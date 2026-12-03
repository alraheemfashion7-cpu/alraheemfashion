"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { SHIPPING_FEE, FREE_SHIPPING_MIN } from "@/lib/constants";

export async function placeOrder(prevState, formData) {
  const supabase = await createClient();
  const nowStamp = Date.now();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?error=" + encodeURIComponent("Please log in to place an order."));
  }

  const values = {
    full_name: String(formData.get("full_name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    postal_code: String(formData.get("postal_code") || "").trim(),
    address: String(formData.get("address") || "").trim(),
    payment_method: String(formData.get("payment_method") || "bank").trim(),
    transaction_id: String(formData.get("transaction_id") || "").trim().toUpperCase(),
    notes: String(formData.get("notes") || "").trim(),
  };

  const receiptFile = formData.get("payment_receipt");
  const hasReceipt = receiptFile && typeof receiptFile === "object" && receiptFile.size > 0;

  const errors = {};
  if (values.full_name.length < 2) errors.full_name = "Please enter your full name.";
  if (values.phone.length < 10) errors.phone = "Please enter a valid Pakistani mobile number.";
  if (!values.email.includes("@")) errors.email = "Please enter a valid email address.";
  if (!values.city) errors.city = "Please select or enter your city.";
  if (values.address.length < 8) errors.address = "Please enter your complete delivery address.";
  if (!["cod", "bank"].includes(values.payment_method)) {
    errors.payment_method = "Please choose Direct Bank Transfer or Cash on Delivery.";
  }

  if (values.payment_method === "bank") {
    if (values.transaction_id.length < 6) {
      errors.transaction_id = "Please enter a valid Transaction ID (at least 6 characters).";
    }
    if (hasReceipt) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(receiptFile.type)) {
        errors.payment_receipt = "Only JPG, PNG, or WEBP images are allowed.";
      } else if (receiptFile.size > 5 * 1024 * 1024) {
        errors.payment_receipt = "Receipt image must be under 5MB.";
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values,
      timestamp: nowStamp,
      message: "Please check the highlighted fields before placing your order.",
    };
  }

  // Risk Check: Duplicate Transaction ID ko block karein
  if (values.payment_method === "bank" && values.transaction_id) {
    const { data: existingTid } = await supabase
      .from("orders")
      .select("id")
      .eq("transaction_id", values.transaction_id)
      .maybeSingle();

    if (existingTid) {
      return {
        errors: { transaction_id: "This Transaction ID has already been used on another order." },
        values,
        timestamp: nowStamp,
        message: "Duplicate Transaction ID detected. Please enter your unique bank transfer TID.",
      };
    }
  }

  // Cart items fetch karein
  const { data: cartRows, error: cartError } = await supabase
    .from("cart_items")
    .select("id, quantity, products (id, name, price, stock, is_active)")
    .eq("user_id", user.id);

  if (cartError || !cartRows || cartRows.length === 0) {
    return { values, timestamp: nowStamp, message: "Your cart is empty." };
  }

  const validItems = cartRows
    .filter((row) => row.products && row.products.is_active && Number(row.products.stock) > 0)
    .map((row) => ({
      product_id: row.products.id,
      product_name: row.products.name,
      unit_price: Number(row.products.price),
      quantity: Math.min(row.quantity, Number(row.products.stock)),
      current_stock: Number(row.products.stock),
    }));

  if (validItems.length === 0) {
    return { values, timestamp: nowStamp, message: "Selected items are out of stock." };
  }

  const subtotal = validItems.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const totalAmount = subtotal + shippingFee;

  // Optional Receipt Upload (agar bucket maujood ho)
  let receiptUrl = null;
  if (values.payment_method === "bank" && hasReceipt) {
    const ext = receiptFile.name.split(".").pop() || "jpg";
    const filePath = `${user.id}/${nowStamp}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: uploadErr } = await supabase.storage
      .from("payment-receipts")
      .upload(filePath, receiptFile, { cacheControl: "3600", upsert: false });

    if (!uploadErr) {
      const { data: pubUrl } = supabase.storage.from("payment-receipts").getPublicUrl(filePath);
      receiptUrl = pubUrl?.publicUrl || null;
    }
  }

  const shippingAddress = {
    full_name: values.full_name,
    phone: values.phone,
    email: values.email,
    city: values.city,
    postal_code: values.postal_code,
    address: values.address,
  };

  const orderPayload = {
    user_id: user.id,
    status: "pending",
    subtotal,
    shipping_fee: shippingFee,
    total_amount: totalAmount,
    shipping_address: shippingAddress,
    payment_method: values.payment_method,
    payment_status: values.payment_method === "bank" ? "pending" : "unpaid",
    transaction_id: values.payment_method === "bank" ? values.transaction_id : null,
    payment_receipt_url: receiptUrl,
    notes: values.notes || null,
  };

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert(orderPayload)
    .select("id")
    .single();

  if (orderError || !order) {
    return {
      values,
      timestamp: nowStamp,
      message: orderError?.message || "Unable to create order.",
    };
  }

  const orderItemsPayload = validItems.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    product_name: item.product_name,
    quantity: item.quantity,
    unit_price: item.unit_price,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(orderItemsPayload);
  if (itemsError) {
    return {
      values,
      timestamp: nowStamp,
      message: "Unable to save order items.",
    };
  }

  for (const item of validItems) {
    await supabase
      .from("products")
      .update({ stock: Math.max(0, item.current_stock - item.quantity) })
      .eq("id", item.product_id);
  }

  await supabase.from("cart_items").delete().eq("user_id", user.id);

  revalidatePath("/cart");
  revalidatePath("/account/orders");
  revalidatePath("/admin/orders");

  redirect(`/order-success/${order.id}`);
}