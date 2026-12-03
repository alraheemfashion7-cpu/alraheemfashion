"use server";

// src/app/actions/categories.js  (replace the WHOLE file with this)

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";

const MAX_SUBCATEGORIES = 20;

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

function failNew(message) {
  redirect("/admin/categories/new?error=" + encodeURIComponent(message));
}

function failList(message) {
  redirect("/admin/categories?error=" + encodeURIComponent(message));
}

/**
 * Reads sub_id[] / sub_name[] / sub_description[] / sub_active[] from the form.
 * `fail` is called with a message when something is invalid.
 */
function parseSubcategories(formData, fail) {
  const ids = formData.getAll("sub_id");
  const names = formData.getAll("sub_name");
  const descriptions = formData.getAll("sub_description");
  const actives = formData.getAll("sub_active");

  const result = [];
  const seen = new Set();

  for (let i = 0; i < names.length; i++) {
    const id = String(ids[i] || "").trim();
    const name = String(names[i] || "").trim();

    if (!name) {
      // empty new rows are ignored, empty existing rows are an error
      if (id) fail("Subcategory name cannot be empty");
      continue;
    }

    const slug = slugify(name);
    if (!slug) fail(`Subcategory "${name}" is not a valid name`);

    if (seen.has(slug)) fail(`Duplicate subcategory name: "${name}"`);
    seen.add(slug);

    result.push({
      id,
      name,
      slug,
      description: String(descriptions[i] || "").trim() || null,
      is_active: actives[i] === undefined ? true : String(actives[i]) !== "0",
      sort_order: result.length,
    });
  }

  if (result.length > MAX_SUBCATEGORIES) {
    fail(`You can have up to ${MAX_SUBCATEGORIES} subcategories per category`);
  }

  return result;
}

/* ---------------------------------------------------------
   CREATE (category + optional subcategories)
--------------------------------------------------------- */
export async function createCategory(formData) {
  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const isActive = formData.get("is_active") === "on";

  if (!name || !slugify(name)) {
    failNew("Category name is required");
  }

  const subcategories = parseSubcategories(formData, failNew);

  const { supabase } = await requireAdmin();

  const { data: category, error } = await supabase
    .from("categories")
    .insert({
      name,
      slug: slugify(name),
      description,
      is_active: isActive,
    })
    .select("id")
    .single();

  if (error) {
    failNew(
      error.code === "23505"
        ? "A category with this name already exists"
        : error.message
    );
  }

  if (subcategories.length > 0) {
    const { error: subError } = await supabase.from("subcategories").insert(
      subcategories.map(({ id, ...sub }) => ({ ...sub, category_id: category.id }))
    );

    if (subError) {
      // rollback so no half-created category is left behind
      await supabase.from("categories").delete().eq("id", category.id);
      failNew(`Unable to save subcategories: ${subError.message}`);
    }
  }

  revalidatePath("/admin/categories");
  revalidatePath("/");
  redirect("/admin/categories?success=created");
}

/* ---------------------------------------------------------
   UPDATE (category + subcategories sync)
--------------------------------------------------------- */
export async function updateCategory(formData) {
  const categoryId = formData.get("category_id")?.toString();
  const name = formData.get("name")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const isActive = formData.get("is_active") === "on";

  if (!categoryId || !name || !slugify(name)) {
    failList("Invalid category details");
  }

  // Only touch subcategories when the form actually includes the editor
  const syncSubs = formData.get("subcategories_included") === "1";
  const subcategories = syncSubs ? parseSubcategories(formData, failList) : [];

  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("categories")
    .update({
      name,
      slug: slugify(name),
      description,
      is_active: isActive,
    })
    .eq("id", categoryId);

  if (error) {
    failList(
      error.code === "23505"
        ? "A category with this name already exists"
        : error.message
    );
  }

  if (syncSubs) {
    const { data: existing, error: existingError } = await supabase
      .from("subcategories")
      .select("id")
      .eq("category_id", categoryId);

    if (existingError) failList(existingError.message);

    const existingIds = new Set((existing || []).map((s) => s.id));
    const submittedExisting = subcategories.filter(
      (s) => s.id && existingIds.has(s.id)
    );
    const submittedNew = subcategories.filter(
      (s) => !s.id || !existingIds.has(s.id)
    );

    // 1) delete the ones that were removed in the form
    const keepIds = new Set(submittedExisting.map((s) => s.id));
    const toDelete = [...existingIds].filter((id) => !keepIds.has(id));

    if (toDelete.length > 0) {
      const { error: delError } = await supabase
        .from("subcategories")
        .delete()
        .in("id", toDelete)
        .eq("category_id", categoryId);

      if (delError) failList(`Unable to remove subcategories: ${delError.message}`);
    }

    // 2) update the existing ones
    const updateResults = await Promise.all(
      submittedExisting.map((sub) =>
        supabase
          .from("subcategories")
          .update({
            name: sub.name,
            slug: sub.slug,
            description: sub.description,
            is_active: sub.is_active,
            sort_order: sub.sort_order,
          })
          .eq("id", sub.id)
          .eq("category_id", categoryId)
      )
    );

    const updateFailed = updateResults.find((r) => r.error);
    if (updateFailed) {
      failList(
        updateFailed.error.code === "23505"
          ? "Two subcategories cannot share the same name"
          : `Unable to update subcategories: ${updateFailed.error.message}`
      );
    }

    // 3) insert the new ones
    if (submittedNew.length > 0) {
      const { error: insError } = await supabase.from("subcategories").insert(
        submittedNew.map(({ id, ...sub }) => ({ ...sub, category_id: categoryId }))
      );

      if (insError) {
        failList(
          insError.code === "23505"
            ? "Two subcategories cannot share the same name"
            : `Unable to add subcategories: ${insError.message}`
        );
      }
    }
  }

  revalidatePath("/admin/categories");
  revalidatePath("/");
  redirect("/admin/categories?success=updated");
}

/* ---------------------------------------------------------
   DELETE (unchanged; subcategories are removed automatically
   because of ON DELETE CASCADE)
--------------------------------------------------------- */
export async function deleteCategory(formData) {
  const categoryId = formData.get("category_id")?.toString();

  if (!categoryId) {
    redirect("/admin/categories?error=" + encodeURIComponent("Invalid category"));
  }

  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId);

  if (error) {
    redirect("/admin/categories?error=" + encodeURIComponent(error.message));
  }

  revalidatePath("/admin/categories");
  revalidatePath("/");
  redirect("/admin/categories?success=deleted");
}