// app/admin/categories/page.jsx
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import CategoryActions from "./CategoryActions";
import { Plus, FolderTree, CheckCircle2, AlertCircle, Layers, GitBranch } from "lucide-react";
import SuccessPopup from "@/components/admin/SuccessPopup";
import Pagination from "@/components/admin/Pagination";

const VISIBLE_CHIPS = 2;
const PAGE_SIZE = 10;

export default async function AdminCategoriesPage({ searchParams }) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;

  const { data: categories, error } = await supabase
    .from("categories")
    .select("*, subcategories(id, name, sort_order)")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Unable to load categories: ${error.message}`);
  }

  const allCategories = (categories || []).map((c) => ({
    ...c,
    subcategories: [...(c.subcategories || [])].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    ),
  }));

  const totalCategories = allCategories.length;
  const activeCount = allCategories.filter((c) => c.is_active).length;
  const hiddenCount = allCategories.filter((c) => !c.is_active).length;
  const totalSubcategories = allCategories.reduce(
    (sum, c) => sum + c.subcategories.length,
    0
  );

  // Pagination calculation (10 per page)
  const totalPages = Math.max(1, Math.ceil(totalCategories / PAGE_SIZE));
  const rawPage = Number(params?.page || 1);
  const currentPage = Number.isFinite(rawPage)
    ? Math.min(Math.max(1, Math.floor(rawPage)), totalPages)
    : 1;

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const paginatedCategories = allCategories.slice(startIdx, startIdx + PAGE_SIZE);

  return (
    <div className="shopmate-inv-wrapper-catead container-fluid px-0">

      {/* Top Header Row */}
      <div className="row align-items-center justify-content-between g-3 mb-4">
        <div className="col-12 col-md-8">
          <span className="shopmate-inv-eyebrow-catead">CATEGORY MANAGEMENT</span>
          <h1 className="shopmate-inv-title-catead">Categories</h1>
          <p className="shopmate-inv-subtitle-catead mb-0">
            Manage your store categories, subcategories, organization, and visibility seamlessly.
          </p>
        </div>

        <div className="col-12 col-md-auto">
          <Link className="shopmate-inv-primary-btn-catead" href="/admin/categories/new">
            <Plus size={18} className="me-2" />
            Add New Category
          </Link>
        </div>
      </div>

      {/* Success Notification Banner */}
      <SuccessPopup type={params?.success} entity="category" />

      {/* Error Notification Banner */}
      {params?.error && (
        <div className="shopmate-inv-notice-catead shopmate-inv-error-notice-catead mb-4" role="alert">
          <AlertCircle size={18} className="flex-shrink-0" />
          <span>{params.error}</span>
        </div>
      )}

      {/* Stats Cards Row */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="shopmate-stat-box-catead">
            <div className="shopmate-stat-icon-wrap-catead shopmate-icon-primary-catead">
              <FolderTree size={22} />
            </div>
            <div>
              <span className="shopmate-stat-label-catead">Total Categories</span>
              <strong className="shopmate-stat-value-catead">{totalCategories}</strong>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="shopmate-stat-box-catead">
            <div className="shopmate-stat-icon-wrap-catead shopmate-icon-success-catead">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <span className="shopmate-stat-label-catead">Active Categories</span>
              <strong className="shopmate-stat-value-catead">{activeCount}</strong>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="shopmate-stat-box-catead">
            <div className="shopmate-stat-icon-wrap-catead shopmate-icon-warning-catead">
              <Layers size={22} />
            </div>
            <div>
              <span className="shopmate-stat-label-catead">Hidden Categories</span>
              <strong className="shopmate-stat-value-catead">{hiddenCount}</strong>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-xl-3">
          <div className="shopmate-stat-box-catead">
            <div className="shopmate-stat-icon-wrap-catead shopmate-icon-primary-catead">
              <GitBranch size={22} />
            </div>
            <div>
              <span className="shopmate-stat-label-catead">Subcategories</span>
              <strong className="shopmate-stat-value-catead">{totalSubcategories}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="shopmate-table-card-catead">
        <div className="shopmate-table-header-catead">
          <div>
            <h2 className="shopmate-table-title-catead">Categories Directory</h2>
            <p className="shopmate-table-desc-catead mb-0">
              Complete list of store product categories and their subcategories.
            </p>
          </div>
          <span className="shopmate-table-badge-catead">{totalCategories} items</span>
        </div>

        {allCategories.length === 0 ? (
          <div className="shopmate-empty-box-catead">
            <div className="shopmate-empty-icon-wrap-catead">
              <FolderTree size={40} />
            </div>
            <h3>No categories found</h3>
            <p>Create your first category to start organizing your products.</p>
            <Link className="shopmate-inv-primary-btn-catead" href="/admin/categories/new">
              <Plus size={18} className="me-2" />
              Add Your First Category
            </Link>
          </div>
        ) : (
          <>
            <div className="table-responsive shopmate-table-wrap-catead">
              <table className="table shopmate-custom-table-catead align-middle mb-0">
                <thead>
                  <tr>
                    <th className="ps-4 col-name-catead">Category</th>
                    <th className="col-slug-catead">Slug</th>
                    <th className="col-subs-catead">Subcategories</th>
                    <th className="col-desc-catead">Description</th>
                    <th className="col-status-catead">Status</th>
                    <th className="text-end pe-4 col-actions-catead">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCategories.map((category) => {
                    const subs = category.subcategories;
                    const extra = subs.length - VISIBLE_CHIPS;
                    const allSubNames = subs.map((s) => s.name).join(", ");

                    return (
                      <tr key={category.id}>
                        <td className="ps-4 col-name-catead">
                          <div className="shopmate-cat-name-wrap-catead">
                            <span className="shopmate-cat-dot-catead" />
                            <strong title={category.name}>{category.name}</strong>
                          </div>
                        </td>

                        <td className="col-slug-catead">
                          <code className="shopmate-slug-pill-catead" title={`/${category.slug}`}>
                            /{category.slug}
                          </code>
                        </td>

                        <td className="col-subs-catead">
                          {subs.length === 0 ? (
                            <span className="shopmate-subnone-catead">None</span>
                          ) : (
                            <div className="shopmate-subline-catead" title={allSubNames}>
                              <span className="shopmate-subcount-catead">
                                <GitBranch size={12} />
                                {subs.length}
                              </span>

                              {subs.slice(0, VISIBLE_CHIPS).map((sub) => (
                                <span className="shopmate-subchip-catead" key={sub.id}>
                                  {sub.name}
                                </span>
                              ))}

                              {extra > 0 && (
                                <span className="shopmate-subchip-more-catead">
                                  +{extra}
                                </span>
                              )}
                            </div>
                          )}
                        </td>

                        <td className="col-desc-catead">
                          <span
                            className="shopmate-cat-desc-catead"
                            title={category.description || "No description provided"}
                          >
                            {category.description || "No description provided"}
                          </span>
                        </td>

                        <td className="col-status-catead">
                          <span
                            className={`shopmate-badge-catead ${
                              category.is_active ? "badge-active-catead" : "badge-inactive-catead"
                            }`}
                          >
                            <span className="shopmate-status-dot-catead" />
                            {category.is_active ? "Active" : "Hidden"}
                          </span>
                        </td>

                        <td className="text-end pe-4 col-actions-catead">
                          <div className="shopmate-action-buttons-catead justify-content-end">
                            <CategoryActions categoryId={category.id} categoryName={category.name} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Pagination
              totalItems={totalCategories}
              pageSize={PAGE_SIZE}
              currentPage={currentPage}
              itemLabel="categories"
            />
          </>
        )}
      </div>

    </div>
  );
}