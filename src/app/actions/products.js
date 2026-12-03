"use server";

// src/app/actions/products.js  (replace the WHOLE file with this)

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";

const BUCKET = "product-images";
const MAX_IMAGES = 10;
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// Slugify helper function
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

/* ---------------------------------------------------------
   Helpers
--------------------------------------------------------- */
const isRealFile = (f) => f instanceof File && f.size > 0;

function failNew(message) {
  redirect(`/admin/products/new?error=${encodeURIComponent(message)}`);
}

function failEdit(productId, message) {
  redirect(
    `/admin/products/${encodeURIComponent(productId || "")}/edit?error=${encodeURIComponent(message)}`
  );
}

function checkImageFiles(files) {
  if (files.length > MAX_IMAGES) {
    return `You can upload up to ${MAX_IMAGES} images`;
  }
  for (const file of files) {
    if (!ALLOWED_TYPES[file.type]) return "Use JPG, PNG or WebP images only";
    if (file.size > MAX_BYTES) return "Each image must be under 5MB";
  }
  return null;
}

// Uploads files one by one. If anything fails, already uploaded files are removed.
async function uploadFiles(supabase, userId, files) {
  const uploaded = [];

  for (const file of files) {
    const path = `${userId}/${crypto.randomUUID()}.${ALLOWED_TYPES[file.type]}`;

    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      contentType: file.type,
      upsert: false,
    });

    if (error) {
      if (uploaded.length > 0) {
        await supabase.storage.from(BUCKET).remove(uploaded.map((u) => u.path));
      }
      return { uploaded: [], error: error.message };
    }

    const url = supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    uploaded.push({ path, url });
  }

  return { uploaded, error: null };
}

// A subcategory is only valid if it belongs to the chosen category
async function resolveSubcategory(supabase, categoryId, subcategoryId) {
  if (!categoryId || !subcategoryId) return null;

  const { data } = await supabase
    .from("subcategories")
    .select("id")
    .eq("id", subcategoryId)
    .eq("category_id", categoryId)
    .maybeSingle();

  return data ? data.id : null;
}

// Orders the new files using the "n:<index>" tokens sent by the form
function orderNewFiles(tokens, files) {
  const ordered = [];
  const used = new Set();

  for (const token of tokens) {
    const match = /^n:(\d+)$/.exec(token);
    if (!match) continue;
    const index = Number(match[1]);
    if (files[index] && !used.has(index)) {
      ordered.push(files[index]);
      used.add(index);
    }
  }

  files.forEach((file, index) => {
    if (!used.has(index)) ordered.push(file);
  });

  return ordered;
}

/* ---------------------------------------------------------
   1. CREATE PRODUCT ACTION
--------------------------------------------------------- */
export async function createProduct(formData) {
  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const price = Number(formData.get("price"));
  const compareAtValue = formData.get("compare_at_price");
  const compareAtPrice =
    compareAtValue !== "" && compareAtValue != null
      ? Number(compareAtValue)
      : null;
  const stock = Number(formData.get("stock"));
  const categoryId = formData.get("category_id")?.toString() || null;
  const subcategoryValue = formData.get("subcategory_id")?.toString() || null;
  const isFeatured = formData.get("is_featured") === "on";
  const isActive = formData.get("is_active") === "on";

  const rawFiles = [
    ...formData.getAll("images"),
    ...formData.getAll("image"), // old single-image field name (fallback)
  ].filter(isRealFile);

  const tokens = formData.getAll("image_order").map(String);
  const files = orderNewFiles(tokens, rawFiles);

  if (
    !name ||
    !slugify(name) ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 0 ||
    (compareAtPrice !== null &&
      (!Number.isFinite(compareAtPrice) || compareAtPrice < 0))
  ) {
    failNew("Please check the product details");
  }

  if (files.length === 0) {
    failNew("Please upload at least one product image");
  }

  const fileError = checkImageFiles(files);
  if (fileError) failNew(fileError);

  const { user, supabase } = await requireAdmin();

  const subcategoryId = await resolveSubcategory(
    supabase,
    categoryId,
    subcategoryValue
  );

  // upload all images
  const { uploaded, error: uploadError } = await uploadFiles(
    supabase,
    user.id,
    files
  );

  if (uploadError) failNew(uploadError);

  const uploadedPaths = uploaded.map((u) => u.path);

  // create product
  const { data: newProduct, error: insertError } = await supabase
    .from("products")
    .insert({
      name,
      slug: slugify(name),
      description,
      price,
      compare_at_price: compareAtPrice,
      stock,
      category_id: categoryId,
      subcategory_id: subcategoryId,
      is_featured: isFeatured,
      is_active: isActive,
    })
    .select("id")
    .single();

  if (insertError) {
    await supabase.storage.from(BUCKET).remove(uploadedPaths);
    failNew(
      insertError.code === "23505"
        ? "A product with this name already exists"
        : insertError.message
    );
  }

  // create image rows (first one = main image)
  const { error: imageError } = await supabase.from("product_images").insert(
    uploaded.map((item, index) => ({
      product_id: newProduct.id,
      image_url: item.url,
      storage_path: item.path,
      alt_text: name,
      sort_order: index,
    }))
  );

  if (imageError) {
    await supabase.storage.from(BUCKET).remove(uploadedPaths);
    await supabase.from("products").delete().eq("id", newProduct.id);
    failNew(imageError.message);
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products?success=created");
}

/* ---------------------------------------------------------
   2. UPDATE PRODUCT ACTION
--------------------------------------------------------- */
export async function updateProduct(formData) {
  const productId = formData.get("product_id")?.toString();
  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const price = Number(formData.get("price"));
  const compareAtValue = formData.get("compare_at_price");
  const compareAtPrice =
    compareAtValue !== "" && compareAtValue != null
      ? Number(compareAtValue)
      : null;
  const stock = Number(formData.get("stock"));
  const categoryId = formData.get("category_id")?.toString() || null;
  const subcategoryValue = formData.get("subcategory_id")?.toString() || null;
  const isFeatured = formData.get("is_featured") === "on";
  const isActive = formData.get("is_active") === "on";

  const syncImages = formData.get("images_included") === "1";
  const tokens = formData.getAll("image_order").map(String);
  const newFiles = formData.getAll("images").filter(isRealFile);

  if (
    !productId ||
    !name ||
    !slugify(name) ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 0 ||
    (compareAtPrice !== null &&
      (!Number.isFinite(compareAtPrice) || compareAtPrice < 0))
  ) {
    failEdit(productId, "Please check the product details");
  }

  const { user, supabase } = await requireAdmin();

  const { data: existingProduct, error: existingError } = await supabase
    .from("products")
    .select("id, slug")
    .eq("id", productId)
    .single();

  if (existingError || !existingProduct) {
    redirect("/admin/products?error=Product%20not%20found");
  }

  const subcategoryId = await resolveSubcategory(
    supabase,
    categoryId,
    subcategoryValue
  );

  /* ---- Work out the final image list (only when the form manages images) ---- */
  let entries = [];
  let existingImages = [];
  let uploaded = [];

  if (syncImages) {
    const { data: imageRows, error: imagesError } = await supabase
      .from("product_images")
      .select("id, storage_path")
      .eq("product_id", productId);

    if (imagesError) failEdit(productId, imagesError.message);

    existingImages = imageRows || [];
    const existingIds = new Set(existingImages.map((img) => img.id));

    // ordered list: { kind: "e", id } or { kind: "n", file }
    const seenExisting = new Set();
    const usedNew = new Set();

    for (const token of tokens) {
      if (token.startsWith("e:")) {
        const id = token.slice(2);
        if (existingIds.has(id) && !seenExisting.has(id)) {
          entries.push({ kind: "e", id });
          seenExisting.add(id);
        }
      } else if (token.startsWith("n:")) {
        const index = Number(token.slice(2));
        if (Number.isInteger(index) && newFiles[index] && !usedNew.has(index)) {
          entries.push({ kind: "n", file: newFiles[index] });
          usedNew.add(index);
        }
      }
    }

    // any new file the tokens did not mention is appended at the end
    newFiles.forEach((file, index) => {
      if (!usedNew.has(index)) entries.push({ kind: "n", file });
    });

    if (entries.length > MAX_IMAGES) {
      failEdit(productId, `A product can have up to ${MAX_IMAGES} images`);
    }

    if (entries.length === 0 && existingImages.length > 0) {
      failEdit(productId, "Keep at least one product image");
    }

    const filesToUpload = entries
      .filter((entry) => entry.kind === "n")
      .map((entry) => entry.file);

    const fileError = checkImageFiles(filesToUpload);
    if (fileError) failEdit(productId, fileError);

    if (filesToUpload.length > 0) {
      const result = await uploadFiles(supabase, user.id, filesToUpload);
      if (result.error) failEdit(productId, result.error);

      uploaded = result.uploaded;
      let cursor = 0;
      entries = entries.map((entry) =>
        entry.kind === "n" ? { ...entry, upload: uploaded[cursor++] } : entry
      );
    }
  }

  const uploadedPaths = uploaded.map((u) => u.path);

  /* ---- Update the product ---- */
  const { error: updateError } = await supabase
    .from("products")
    .update({
      name,
      slug: slugify(name),
      description,
      price,
      compare_at_price: compareAtPrice,
      stock,
      category_id: categoryId,
      subcategory_id: subcategoryId,
      is_featured: isFeatured,
      is_active: isActive,
    })
    .eq("id", productId);

  if (updateError) {
    if (uploadedPaths.length > 0) {
      await supabase.storage.from(BUCKET).remove(uploadedPaths);
    }
    failEdit(
      productId,
      updateError.code === "23505"
        ? "A product with this name already exists"
        : updateError.message
    );
  }

  /* ---- Sync the images ---- */
  if (syncImages) {
    // 1) insert the new image rows
    const newRows = entries
      .map((entry, index) =>
        entry.kind === "n"
          ? {
              product_id: productId,
              image_url: entry.upload.url,
              storage_path: entry.upload.path,
              alt_text: name,
              sort_order: index,
            }
          : null
      )
      .filter(Boolean);

    if (newRows.length > 0) {
      const { error: insertError } = await supabase
        .from("product_images")
        .insert(newRows);

      if (insertError) {
        await supabase.storage.from(BUCKET).remove(uploadedPaths);
        failEdit(productId, insertError.message);
      }
    }

    // 2) update order + alt text of the images that were kept
    const reorderResults = await Promise.all(
      entries
        .map((entry, index) =>
          entry.kind === "e"
            ? supabase
                .from("product_images")
                .update({ sort_order: index, alt_text: name })
                .eq("id", entry.id)
                .eq("product_id", productId)
            : null
        )
        .filter(Boolean)
    );

    const reorderFailed = reorderResults.find((result) => result.error);
    if (reorderFailed) failEdit(productId, reorderFailed.error.message);

    // 3) delete the images that were removed in the form
    const keptIds = new Set(
      entries.filter((entry) => entry.kind === "e").map((entry) => entry.id)
    );
    const removed = existingImages.filter((img) => !keptIds.has(img.id));

    if (removed.length > 0) {
      const { error: deleteRowsError } = await supabase
        .from("product_images")
        .delete()
        .in(
          "id",
          removed.map((img) => img.id)
        )
        .eq("product_id", productId);

      if (deleteRowsError) failEdit(productId, deleteRowsError.message);

      const removedPaths = removed.map((img) => img.storage_path).filter(Boolean);
      if (removedPaths.length > 0) {
        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .remove(removedPaths);

        if (storageError) {
          console.error("Images removed from DB, but files remain in storage:", storageError.message);
        }
      }
    }
  }

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}/edit`);
  revalidatePath("/products");
  revalidatePath(`/products/${slugify(name)}`);
  revalidatePath("/");
  redirect("/admin/products?success=updated");
}

/* ---------------------------------------------------------
   3. DELETE PRODUCT ACTION (unchanged)
--------------------------------------------------------- */
export async function deleteProduct(formData) {
  const productId = formData.get("product_id")?.toString();

  if (!productId) {
    redirect("/admin/products?error=Invalid%20product");
  }

  const { supabase } = await requireAdmin();

  const { data: images, error: imageQueryError } = await supabase
    .from("product_images")
    .select("storage_path")
    .eq("product_id", productId);

  if (imageQueryError) {
    redirect(
      `/admin/products?error=${encodeURIComponent(imageQueryError.message)}`
    );
  }

  const { error: deleteError } = await supabase
    .from("products")
    .delete()
    .eq("id", productId);

  if (deleteError) {
    redirect(
      `/admin/products?error=${encodeURIComponent(deleteError.message)}`
    );
  }

  const paths = (images || [])
    .map((item) => item.storage_path)
    .filter(Boolean);

  if (paths.length > 0) {
    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove(paths);

    if (storageError) {
      console.error("Product deleted, but some images remain:", storageError.message);
    }
  }

  revalidatePath("/admin/products");
  revalidatePath("/");
  redirect("/admin/products?success=deleted");
}