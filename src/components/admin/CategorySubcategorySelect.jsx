"use client";

import { useMemo, useState } from "react";
import { Layers3, GitBranch } from "lucide-react";

export default function CategorySubcategorySelect({
  categories = [],
  subcategories = [],
  defaultCategoryId = "",
  defaultSubcategoryId = "",
}) {
  const [categoryId, setCategoryId] = useState(defaultCategoryId || "");
  const [subcategoryId, setSubcategoryId] = useState(defaultSubcategoryId || "");

  // Only subcategories of the chosen category. Hidden ones are shown only if
  // the product is already using them.
  const options = useMemo(
    () =>
      subcategories.filter(
        (s) =>
          s.category_id === categoryId &&
          (s.is_active !== false || s.id === defaultSubcategoryId)
      ),
    [subcategories, categoryId, defaultSubcategoryId]
  );

  function handleCategoryChange(e) {
    setCategoryId(e.target.value);
    setSubcategoryId(""); // subcategory belongs to a category, so reset it
  }

  const subDisabled = !categoryId || options.length === 0;

  let subHint = "Pick the most specific group for this product.";
  if (!categoryId) subHint = "Select a category first to see its subcategories.";
  else if (options.length === 0) subHint = "This category has no subcategories yet.";

  return (
    <>
      <div className="col-12 col-md-6">
        <div className="product-field-prodform">
          <label htmlFor="category_id">
            Product Category
            <span className="product-optional-prodform">Optional</span>
          </label>

          <div className="product-select-wrap-prodform">
            <Layers3 size={18} aria-hidden="true" />
            <select
              id="category_id"
              name="category_id"
              value={categoryId}
              onChange={handleCategoryChange}
            >
              <option value="">Uncategorized</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <small>
            {categories.length === 0
              ? "No active categories available. You can add a category later."
              : "Choose the category that best fits this product."}
          </small>
        </div>
      </div>

      <div className="col-12 col-md-6">
        <div className="product-field-prodform">
          <label htmlFor="subcategory_id">
            Subcategory
            <span className="product-optional-prodform">Optional</span>
          </label>

          <div className="product-select-wrap-prodform">
            <GitBranch size={18} aria-hidden="true" />
            <select
              id="subcategory_id"
              name="subcategory_id"
              value={subcategoryId}
              onChange={(e) => setSubcategoryId(e.target.value)}
              disabled={subDisabled}
            >
              <option value="">
                {!categoryId
                  ? "Select a category first"
                  : options.length === 0
                  ? "No subcategories available"
                  : "No subcategory"}
              </option>
              {options.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                  {sub.is_active === false ? " (hidden)" : ""}
                </option>
              ))}
            </select>
          </div>

          <small>{subHint}</small>
        </div>
      </div>
    </>
  );
}