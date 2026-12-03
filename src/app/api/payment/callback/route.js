import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("order_id");
  const tracker = searchParams.get("tracker") || searchParams.get("token");

  if (!orderId) {
    return NextResponse.redirect(new URL("/products", request.url));
  }

  const supabase = await createClient();

  await supabase
    .from("orders")
    .update({
      payment_status: "paid",
      status: "confirmed",
      transaction_id: tracker || `CARD-${Date.now()}`,
    })
    .eq("id", orderId);

  return NextResponse.redirect(new URL(`/order-success/${orderId}`, request.url));
}