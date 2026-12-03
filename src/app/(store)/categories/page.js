import Link from "next/link";
import { ArrowRight, FolderTree } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories | Al Raheem Fashion" };

export default async function CategoriesPage() {
  const supabase = await createClient();

  const [
    { data: categories },
    { data: subcategories },
    { data: products },
  ] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name, slug, description")
      .eq("is_active", true)
      .order("name", { ascending: true }),
    supabase
      .from("subcategories")
      .select("id, name, slug, category_id")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("category_id, subcategory_id")
      .eq("is_active", true),
  ]);

  const catCounts = {};
  const subCounts = {};

  (products || []).forEach((p) => {
    if (p.category_id) {
      catCounts[p.category_id] = (catCounts[p.category_id] || 0) + 1;
    }
    if (p.subcategory_id) {
      subCounts[p.subcategory_id] = (subCounts[p.subcategory_id] || 0) + 1;
    }
  });

  const subsByCategory = {};
  (subcategories || []).forEach((sub) => {
    if (!subsByCategory[sub.category_id]) {
      subsByCategory[sub.category_id] = [];
    }
    subsByCategory[sub.category_id].push(sub);
  });

  const list = categories || [];

  return (
    <>
      <section className="shopmate-hero-shopad">
        <div className="shopmate-wrap-homad shopmate-hero-inner-shopad">
          <h1>Shop by category</h1>
          <p>Browse our collections and find exactly what you are looking for.</p>
        </div>
      </section>

      <section className="shopmate-section-homad">
        <div className="shopmate-wrap-homad">
          {list.length === 0 ? (
            <div className="shopmate-empty-homad">
              <span>
                <FolderTree size={30} />
              </span>
              <strong>No categories yet</strong>
              <p>Categories will show up here soon.</p>
            </div>
          ) : (
            <div className="shopmate-cat-grid-homad">
              {list.map((cat) => {
                const catSubs = subsByCategory[cat.id] || [];
                const totalItems = catCounts[cat.id] || 0;

                return (
                  <div key={cat.id} className="shopmate-cat-card-homad">
                    {/* Main Category Header Link */}
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className="shopmate-cat-main-link-homad"
                    >
                      <span className="shopmate-cat-icon-homad">
                        <FolderTree size={22} />
                      </span>
                      <div className="shopmate-cat-info-homad">
                        <strong>{cat.name}</strong>
                        <small>
                          {totalItems} {totalItems === 1 ? "product" : "products"}
                        </small>
                      </div>
                      <ArrowRight size={17} className="shopmate-cat-arrow-homad" />
                    </Link>

                    {/* Subcategories Pills (agar is category ki subcategories hon) */}
                    {catSubs.length > 0 && (
                      <div className="shopmate-cat-subs-homad">
                        {catSubs.map((sub) => {
                          const subTotal = subCounts[sub.id] || 0;
                          return (
                            <Link
                              key={sub.id}
                              href={`/products?category=${cat.slug}&subcategory=${sub.slug}`}
                              className="shopmate-sub-pill-homad"
                            >
                              <span>{sub.name}</span>
                              {subTotal > 0 && <em>{subTotal}</em>}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}