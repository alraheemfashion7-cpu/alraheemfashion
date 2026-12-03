// src/components/products/ProductFilters.jsx  (replace the whole file)
//
// Server wrapper: your /products page keeps importing
//   import ProductFilters, { SortSelect } from "@/components/products/ProductFilters"
// exactly like before. This wrapper loads the subcategories itself, then renders the
// client component (ProductFiltersClient.jsx).
// If the page already passes a `subcategories` prop, that is used instead.

import { createClient } from "@/lib/supabase/server";
import ProductFiltersClient from "./ProductFiltersClient";

export { SortSelect } from "./ProductFiltersClient";

export default async function ProductFilters({ categories, subcategories, current }) {
  let subs = subcategories;

  if (!subs) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("subcategories")
      .select("id, name, slug, category_id")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    subs = data || [];
  }

  return (
    <ProductFiltersClient
      categories={categories}
      subcategories={subs}
      current={current}
    />
  );
}