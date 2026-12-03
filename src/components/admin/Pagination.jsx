"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push("left-ellipsis");
  }

  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (end < totalPages - 1) {
    pages.push("right-ellipsis");
  }

  pages.push(totalPages);
  return pages;
}

export default function Pagination({
  totalItems = 0,
  pageSize = 10,
  currentPage = 1,
  itemLabel = "items",
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const total = Number(totalItems || 0);
  const size = Math.max(1, Number(pageSize || 10));

  // Agar total items pageSize (e.g. 10) ya us se kam hain to pagination show na ho
  if (total <= size) {
    return null;
  }

  const totalPages = Math.ceil(total / size);
  const safePage = Math.min(Math.max(1, Number(currentPage || 1)), totalPages);
  const startIndex = (safePage - 1) * size + 1;
  const endIndex = Math.min(safePage * size, total);

  const createHref = (targetPage) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    if (targetPage <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(targetPage));
    }
    const queryString = params.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  };

  const pageItems = buildPageNumbers(safePage, totalPages);

  return (
    <nav className="shopmate-pagination-wrap-pgad" aria-label="Pagination">
      <div className="shopmate-pagination-meta-pgad">
        Showing <strong>{startIndex}</strong>–<strong>{endIndex}</strong> of{" "}
        <strong>{total}</strong> {itemLabel}
      </div>

      <div className="shopmate-pagination-controls-pgad">
        {safePage > 1 ? (
          <>
            <Link
              href={createHref(1)}
              className="shopmate-page-btn-pgad icon-only-pgad"
              aria-label="First page"
              title="First page"
            >
              <ChevronsLeft size={16} />
            </Link>
            <Link
              href={createHref(safePage - 1)}
              className="shopmate-page-btn-pgad"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </Link>
          </>
        ) : (
          <>
            <span className="shopmate-page-btn-pgad icon-only-pgad disabled-pgad" aria-disabled="true">
              <ChevronsLeft size={16} />
            </span>
            <span className="shopmate-page-btn-pgad disabled-pgad" aria-disabled="true">
              <ChevronLeft size={16} />
              <span>Prev</span>
            </span>
          </>
        )}

        <div className="shopmate-page-numbers-pgad">
          {pageItems.map((item, idx) => {
            if (typeof item === "string") {
              return (
                <span key={`${item}-${idx}`} className="shopmate-page-dots-pgad">
                  …
                </span>
              );
            }

            const isActive = item === safePage;
            return (
              <Link
                key={item}
                href={createHref(item)}
                aria-current={isActive ? "page" : undefined}
                className={`shopmate-page-num-pgad ${isActive ? "active-pgad" : ""}`}
              >
                {item}
              </Link>
            );
          })}
        </div>

        {safePage < totalPages ? (
          <>
            <Link
              href={createHref(safePage + 1)}
              className="shopmate-page-btn-pgad"
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </Link>
            <Link
              href={createHref(totalPages)}
              className="shopmate-page-btn-pgad icon-only-pgad"
              aria-label="Last page"
              title="Last page"
            >
              <ChevronsRight size={16} />
            </Link>
          </>
        ) : (
          <>
            <span className="shopmate-page-btn-pgad disabled-pgad" aria-disabled="true">
              <span>Next</span>
              <ChevronRight size={16} />
            </span>
            <span className="shopmate-page-btn-pgad icon-only-pgad disabled-pgad" aria-disabled="true">
              <ChevronsRight size={16} />
            </span>
          </>
        )}
      </div>
    </nav>
  );
}