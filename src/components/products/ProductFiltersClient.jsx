"use client";

// src/components/products/ProductFiltersClient.jsx  (NEW file, next to ProductFilters.jsx)
//
// Same filter as before. Only change: every category that has subcategories gets a
// chevron, and clicking it smoothly opens / closes its subcategories (accordion).

import { useState, useEffect, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Check, ChevronDown } from "lucide-react";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
];

function buildUrl(current, patch) {
  const next = { ...current, ...patch };
  const params = new URLSearchParams();
  ["q", "category", "subcategory", "min", "max", "instock"].forEach((key) => {
    if (next[key]) params.set(key, next[key]);
  });
  if (next.sort && next.sort !== "newest") params.set("sort", next.sort);
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

// `current` comes from the page; subcategory is read from the URL so it is never lost

function useCurrent(current) {
  const searchParams = useSearchParams();

  return {
    ...current,
    category: searchParams.get("category") ?? current.category ?? "",
    subcategory: searchParams.get("subcategory") ?? current.subcategory ?? "",
  };
}


export function SortSelect({ current: currentFromPage }) {
  const router = useRouter();
  const current = useCurrent(currentFromPage);
  const [, startTransition] = useTransition();

  return (
    <label className="shopmate-sort-shopad">
      <span>Sort by</span>
      <select
        value={current.sort}
        onChange={(e) =>
          startTransition(() =>
            router.push(buildUrl(current, { sort: e.target.value }), { scroll: false })
          )
        }
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ProductFiltersClient({
  categories,
  subcategories = [],
  current: currentFromPage,
}) {
  const router = useRouter();
  const current = useCurrent(currentFromPage);
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState(current.min);
  const [max, setMax] = useState(current.max);

  // which category's subcategories are open (the selected category starts open)
  const [openId, setOpenId] = useState(
    () => categories.find((cat) => cat.slug === current.category)?.id ?? null
  );

  useEffect(() => {
    setMin(current.min);
    setMax(current.max);
  }, [current.min, current.max]);

  useEffect(() => {
    const match = categories.find((cat) => cat.slug === current.category);
    setOpenId(match ? match.id : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current.category]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activeCount = [current.category, current.min, current.max, current.instock].filter(Boolean).length;

  const apply = (patch) =>
    startTransition(() => router.push(buildUrl(current, patch), { scroll: false }));

  const clearAll = () => {
    apply({ category: "", subcategory: "", min: "", max: "", instock: "" });
    setOpen(false);
  };

  const subsOf = (categoryId) => subcategories.filter((sub) => sub.category_id === categoryId);

  
function handleCategoryClick(cat, hasSubs) {
  const isCurrent = current.category === cat.slug;

  if (isCurrent) {
    // If a subcategory is selected, clicking its parent
    // should show all products of the main category.
    if (current.subcategory) {
      setOpenId(hasSubs ? cat.id : null);
      apply({
        category: cat.slug,
        subcategory: "",
      });
      return;
    }

    // Otherwise only toggle the dropdown.
    if (hasSubs) {
      setOpenId((prev) => (prev === cat.id ? null : cat.id));
    }

    return;
  }

  // New main category selected.
  setOpenId(hasSubs ? cat.id : null);

  apply({
    category: cat.slug,
    subcategory: "",
  });
}


  const panel = (
    <div className={`shopmate-panel-shopad ${isPending ? "pending-shopad" : ""}`}>
      <div className="shopmate-panel-head-shopad">
        <h3>Filters</h3>
        {activeCount > 0 && (
          <button type="button" onClick={clearAll}>
            Clear all
          </button>
        )}
      </div>

      <div className="shopmate-group-shopad">
        <span>Category</span>
        <button
          type="button"
          className={`shopmate-opt-shopad ${!current.category ? "active-shopad" : ""}`}
          onClick={() => apply({ category: "", subcategory: "" })}
        >
          All products {!current.category && <Check size={15} />}
        </button>

        {categories.map((cat) => {
          const subs = subsOf(cat.id);
          const hasSubs = subs.length > 0;
          const isCurrent = current.category === cat.slug;
          const isOpen = hasSubs && openId === cat.id;

          return (
            <div className="shopmate-cat-block-shopad" key={cat.id}>
              <button
                type="button"
                className={`shopmate-opt-shopad ${isCurrent ? "active-shopad" : ""}`}
                onClick={() => handleCategoryClick(cat, hasSubs)}
                aria-expanded={hasSubs ? isOpen : undefined}
              >
                <span>{cat.name}</span>

                <span className="shopmate-opt-end-shopad">
                  {isCurrent && !current.subcategory && <Check size={15} />}
                  {hasSubs && (
                    <ChevronDown
                      size={16}
                      className={`shopmate-chev-shopad ${isOpen ? "open-shopad" : ""}`}
                    />
                  )}
                </span>
              </button>

              {hasSubs && (
                <div
                  className={`shopmate-sublist-wrap-shopad ${isOpen ? "open-shopad" : ""}`}
                  aria-hidden={!isOpen}
                >
                  <div className="shopmate-sublist-shopad">
                    <div
                      className="shopmate-sublist-inner-shopad"
                      role="group"
                      aria-label={`${cat.name} subcategories`}
                    >
                      <button
                        type="button"
                        tabIndex={isOpen ? 0 : -1}
                        style={{ "--i": 0 }}
                        className={`shopmate-sub-opt-shopad ${isCurrent && !current.subcategory ? "active-shopad" : ""}`}
                        onClick={() => apply({ category: cat.slug, subcategory: "" })}
                      >
                        <span>All {cat.name}</span>
                        {isCurrent && !current.subcategory && <Check size={14} />}
                      </button>

                      {subs.map((sub, index) => {
                        const subActive = isCurrent && current.subcategory === sub.slug;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            style={{ "--i": index + 1 }}
                            className={`shopmate-sub-opt-shopad ${subActive ? "active-shopad" : ""}`}
                            onClick={() => apply({ category: cat.slug, subcategory: sub.slug })}
                          >
                            <span>{sub.name}</span>
                            {subActive && <Check size={14} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="shopmate-group-shopad">
        <span>Price range (Rs.)</span>
        <div className="shopmate-price-shopad">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Min"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            aria-label="Minimum price"
          />
          <i />
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Max"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            aria-label="Maximum price"
          />
        </div>
        <button
          type="button"
          className="shopmate-apply-shopad"
          onClick={() => apply({ min, max })}
        >
          Apply price
        </button>
      </div>

      <div className="shopmate-group-shopad">
        <span>Availability</span>
        <button
          type="button"
          className="shopmate-switch-row-shopad"
          onClick={() => apply({ instock: current.instock ? "" : "1" })}
          role="switch"
          aria-checked={Boolean(current.instock)}
        >
          In stock only
          <i className={current.instock ? "on-shopad" : ""} />
        </button>
      </div>
    </div>
  );

  return (
    <aside className="shopmate-side-shopad">
      <button type="button" className="shopmate-mobile-btn-shopad" onClick={() => setOpen(true)}>
        <SlidersHorizontal size={17} />
        Filters
        {activeCount > 0 && <em>{activeCount}</em>}
      </button>

      <div className="shopmate-desktop-panel-shopad">{panel}</div>

      <div
        className={`shopmate-sheet-overlay-shopad ${open ? "open-shopad" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div className={`shopmate-sheet-shopad ${open ? "open-shopad" : ""}`}>
        <div className="shopmate-sheet-head-shopad">
          <strong>Filters</strong>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close filters">
            <X size={19} />
          </button>
        </div>
        <div className="shopmate-sheet-body-shopad">{panel}</div>
        <div className="shopmate-sheet-foot-shopad">
          <button type="button" className="shopmate-apply-shopad" onClick={() => setOpen(false)}>
            Show results
          </button>
        </div>
      </div>
    </aside>
  );
}