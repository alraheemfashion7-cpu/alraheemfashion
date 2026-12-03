"use client";

// app/admin/categories/new/SubcategoryFields.jsx

import { useRef, useState } from "react";
import { GitBranch, Plus, Trash2, CornerDownRight } from "lucide-react";

const MAX_SUBCATEGORIES = 20;

export default function SubcategoryFields() {
  const nextKey = useRef(1);
  const [rows, setRows] = useState([{ key: 0 }]);
  const listRef = useRef(null);

  function addRow() {
    if (rows.length >= MAX_SUBCATEGORIES) return;
    const key = nextKey.current++;
    setRows((prev) => [...prev, { key }]);

    // focus the new row's name input after render
    requestAnimationFrame(() => {
      const inputs = listRef.current?.querySelectorAll("input[name='sub_name']");
      inputs?.[inputs.length - 1]?.focus();
    });
  }

  function removeRow(key) {
    setRows((prev) => (prev.length === 1 ? [{ key: nextKey.current++ }] : prev.filter((r) => r.key !== key)));
  }

  function handleNameKeyDown(e) {
    // Enter adds a new row instead of submitting the whole form
    if (e.key === "Enter") {
      e.preventDefault();
      addRow();
    }
  }

  return (
    <section className="category-form-card-catform">
      <div className="category-card-heading-catform">
        <div className="category-section-icon-catform category-icon-gold-catform">
          <GitBranch size={20} aria-hidden="true" />
        </div>

        <div>
          <h2>Subcategories</h2>
          <p>Break this category into smaller groups. Leave empty if not needed.</p>
        </div>

        <span className="category-sub-count-catform">
          {rows.length} / {MAX_SUBCATEGORIES}
        </span>
      </div>

      <div className="category-sub-list-catform" ref={listRef}>
        {rows.map((row, index) => (
          <div className="category-sub-row-catform" key={row.key}>
            <span className="category-sub-index-catform" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="category-sub-fields-catform">
              <div className="category-sub-input-wrap-catform">
                <CornerDownRight size={16} aria-hidden="true" />
                <input
                  type="text"
                  name="sub_name"
                  placeholder="Subcategory name e.g. Sneakers, Formal Shoes"
                  maxLength={100}
                  autoComplete="off"
                  onKeyDown={handleNameKeyDown}
                  aria-label={`Subcategory ${index + 1} name`}
                />
              </div>

              <input
                type="text"
                name="sub_description"
                className="category-sub-desc-catform"
                placeholder="Short description (optional)"
                maxLength={200}
                autoComplete="off"
                onKeyDown={handleNameKeyDown}
                aria-label={`Subcategory ${index + 1} description`}
              />
            </div>

            <button
              type="button"
              className="category-sub-remove-catform"
              onClick={() => removeRow(row.key)}
              aria-label={`Remove subcategory ${index + 1}`}
              title="Remove"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div className="category-sub-toolbar-catform">
        <button
          type="button"
          className="category-sub-add-btn-catform"
          onClick={addRow}
          disabled={rows.length >= MAX_SUBCATEGORIES}
        >
          <Plus size={17} aria-hidden="true" />
          <span>Add Subcategory</span>
        </button>

        <small>Tip: press Enter inside a name field to add the next one quickly.</small>
      </div>
    </section>
  );
}