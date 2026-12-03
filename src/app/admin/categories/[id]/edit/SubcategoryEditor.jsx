"use client";

// Place next to the edit page, e.g.
// src/app/admin/categories/[id]/edit/SubcategoryEditor.jsx

import { useRef, useState } from "react";
import { GitBranch, Plus, Trash2, CornerDownRight } from "lucide-react";

const MAX_SUBCATEGORIES = 20;

export default function SubcategoryEditor({ initial = [] }) {
  const nextKey = useRef(initial.length + 1);
  const listRef = useRef(null);

  const [rows, setRows] = useState(() =>
    initial.map((sub, i) => ({
      key: i,
      id: sub.id,
      name: sub.name || "",
      description: sub.description || "",
      is_active: sub.is_active !== false,
    }))
  );

  function addRow() {
    if (rows.length >= MAX_SUBCATEGORIES) return;
    const key = nextKey.current++;
    setRows((prev) => [
      ...prev,
      { key, id: "", name: "", description: "", is_active: true },
    ]);

    requestAnimationFrame(() => {
      const inputs = listRef.current?.querySelectorAll("input[name='sub_name']");
      inputs?.[inputs.length - 1]?.focus();
    });
  }

  function removeRow(key) {
    setRows((prev) => prev.filter((r) => r.key !== key));
  }

  function patchRow(key, patch) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addRow();
    }
  }

  return (
    <div className="edit-sub-wrap-catedit">
      {/* tells the server action that subcategories are part of this form */}
      <input type="hidden" name="subcategories_included" value="1" />

      <div className="edit-sub-head-catedit">
        <div className="edit-sub-icon-catedit">
          <GitBranch size={19} aria-hidden="true" />
        </div>

        <div>
          <h3>Subcategories</h3>
          <p>Add, rename, hide or remove subcategories of this category.</p>
        </div>

        <span className="edit-sub-count-catedit">
          {rows.length} / {MAX_SUBCATEGORIES}
        </span>
      </div>

      {rows.length === 0 && (
        <div className="edit-sub-empty-catedit">
          No subcategories yet. Use the button below to add the first one.
        </div>
      )}

      <div className="edit-sub-list-catedit" ref={listRef}>
        {rows.map((row, index) => (
          <div
            className={`edit-sub-row-catedit${row.is_active ? "" : " edit-sub-row-hidden-catedit"}`}
            key={row.key}
          >
            <span className="edit-sub-index-catedit" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="edit-sub-fields-catedit">
              <input type="hidden" name="sub_id" value={row.id} />
              <input type="hidden" name="sub_active" value={row.is_active ? "1" : "0"} />

              <div className="edit-sub-input-wrap-catedit">
                <CornerDownRight size={16} aria-hidden="true" />
                <input
                  type="text"
                  name="sub_name"
                  value={row.name}
                  onChange={(e) => patchRow(row.key, { name: e.target.value })}
                  onKeyDown={handleKeyDown}
                  placeholder="Subcategory name"
                  maxLength={100}
                  autoComplete="off"
                  aria-label={`Subcategory ${index + 1} name`}
                />
              </div>

              <input
                type="text"
                name="sub_description"
                className="edit-sub-desc-catedit"
                value={row.description}
                onChange={(e) => patchRow(row.key, { description: e.target.value })}
                onKeyDown={handleKeyDown}
                placeholder="Short description (optional)"
                maxLength={200}
                autoComplete="off"
                aria-label={`Subcategory ${index + 1} description`}
              />
            </div>

            <div className="edit-sub-side-catedit">
              <button
                type="button"
                role="switch"
                aria-checked={row.is_active}
                className={`edit-sub-switch-catedit${row.is_active ? " edit-sub-switch-on-catedit" : ""}`}
                onClick={() => patchRow(row.key, { is_active: !row.is_active })}
                title={row.is_active ? "Active — click to hide" : "Hidden — click to activate"}
              >
                <span />
              </button>

              <button
                type="button"
                className="edit-sub-remove-catedit"
                onClick={() => removeRow(row.key)}
                aria-label={`Remove subcategory ${index + 1}`}
                title="Remove"
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="edit-sub-toolbar-catedit">
        <button
          type="button"
          className="edit-sub-add-catedit"
          onClick={addRow}
          disabled={rows.length >= MAX_SUBCATEGORIES}
        >
          <Plus size={17} aria-hidden="true" />
          <span>Add Subcategory</span>
        </button>

        <small>Removed subcategories are deleted when you click Update Category.</small>
      </div>
    </div>
  );
}