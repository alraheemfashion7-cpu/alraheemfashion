"use client";

// src/components/products/ProductGallery.jsx  (replace the whole file)
// Props unchanged: <ProductGallery images={[{ url, alt }]} name="..." />
//
// Features
//  - main image shown at its NATURAL size (no fixed height / aspect ratio)
//  - hover zoom (desktop) that follows the cursor
//  - click opens a full-screen lightbox with click-to-zoom, arrows, ESC, thumbnails
//  - thumbnail slider under the image: 5 visible, scrolls sideways for more
//  - prev/next arrows, counter, swipe on touch devices

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const VISIBLE_THUMBS = 5;
const HOVER_ZOOM = 2;
const LIGHTBOX_ZOOM = 2.2;

function pointInside(e, element) {
  const rect = element.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  return {
    x: Math.min(100, Math.max(0, x)),
    y: Math.min(100, Math.max(0, y)),
  };
}

export default function ProductGallery({ images = [], name = "Product" }) {
  const list = images.filter((img) => img?.url);
  const total = list.length;

  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // hover zoom on the main image
  const [hover, setHover] = useState({ on: false, x: 50, y: 50 });

  // lightbox
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lbZoom, setLbZoom] = useState({ on: false, x: 50, y: 50 });

  const stripRef = useRef(null);
  const thumbRefs = useRef([]);
  const touchStartX = useRef(null);
  const swiped = useRef(false);
  const lbThumbRefs = useRef([]);

  useEffect(() => setMounted(true), []);

  /* ---------- thumbnail strip helpers ---------- */
  const updateArrows = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    setCanPrev(strip.scrollLeft > 2);
    setCanNext(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 2);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows, total]);

  // keep the active thumbnail visible inside the strip (without moving the page)
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[active];
    if (!strip || !thumb) return;
    const target = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);

  const go = useCallback(
    (index) => {
      if (total === 0) return;
      setActive((index + total) % total);
      setLbZoom({ on: false, x: 50, y: 50 });
    },
    [total]
  );

  function scrollStrip(direction) {
    const strip = stripRef.current;
    if (!strip) return;
    strip.scrollBy({ left: direction * strip.clientWidth * 0.8, behavior: "smooth" });
  }

  /* ---------- lightbox ---------- */
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setLbZoom({ on: false, x: 50, y: 50 });
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(e) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") go(active - 1);
      else if (e.key === "ArrowRight") go(active + 1);
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, active, go, closeLightbox]);

  // keep the active thumbnail visible inside the lightbox strip
  useEffect(() => {
    if (!lightboxOpen) return;
    lbThumbRefs.current[active]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active, lightboxOpen]);

  /* ---------- main image interactions ---------- */
  function handleMouseEnter() {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
      setHover((h) => ({ ...h, on: true }));
    }
  }

  function handleMouseMove(e) {
    if (!hover.on) return;
    const { x, y } = pointInside(e, e.currentTarget);
    setHover({ on: true, x, y });
  }

  function handleMainClick() {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    setLightboxOpen(true);
  }

  function handleMainKeyDown(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setLightboxOpen(true);
    }
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      swiped.current = true; // stop the following click from opening the lightbox
      go(diff < 0 ? active + 1 : active - 1);
    }
  }

  /* ---------- empty state ---------- */
  if (total === 0) {
    return (
      <div className="product-gallery-pdgal">
        <div className="product-gallery-main-pdgal product-gallery-empty-pdgal">
          <ImageOff size={44} aria-hidden="true" />
          <span>No image available</span>
        </div>
      </div>
    );
  }

  const current = list[active];
  const showThumbs = total > 1;
  const scrollable = total > VISIBLE_THUMBS;

  return (
    <div className="product-gallery-pdgal">
      {/* ---------- Main image ---------- */}
      <div
        className="product-gallery-main-pdgal"
        role="button"
        tabIndex={0}
        aria-label={`${name} image ${active + 1} of ${total}. Click to zoom`}
        onClick={handleMainClick}
        onKeyDown={handleMainKeyDown}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHover({ on: false, x: 50, y: 50 })}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
          swiped.current = false;
        }}
        onTouchEnd={handleTouchEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.url}
          src={current.url}
          alt={current.alt || `${name} - image ${active + 1}`}
          className="product-gallery-main-img-pdgal"
          draggable={false}
          style={{
            transform: hover.on ? `scale(${HOVER_ZOOM})` : "scale(1)",
            transformOrigin: `${hover.x}% ${hover.y}%`,
          }}
        />

        <span className="product-gallery-hint-pdgal">
          <ZoomIn size={14} aria-hidden="true" />
          Click to zoom
        </span>

        {showThumbs && (
          <>
            <span className="product-gallery-counter-pdgal">
              {active + 1} / {total}
            </span>

            <button
              type="button"
              className="product-gallery-nav-pdgal product-gallery-nav-prev-pdgal"
              onClick={(e) => {
                e.stopPropagation();
                go(active - 1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="product-gallery-nav-pdgal product-gallery-nav-next-pdgal"
              onClick={(e) => {
                e.stopPropagation();
                go(active + 1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* ---------- Thumbnails slider: 5 visible, the rest scroll sideways ---------- */}
      {showThumbs && (
        <div className="product-gallery-thumbs-wrap-pdgal">
          {scrollable && (
            <button
              type="button"
              className="product-gallery-arrow-pdgal product-gallery-arrow-prev-pdgal"
              onClick={() => scrollStrip(-1)}
              disabled={!canPrev}
              aria-label="Scroll thumbnails left"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          )}

          <div
            className="product-gallery-thumbs-pdgal"
            ref={stripRef}
            onScroll={updateArrows}
            role="tablist"
            aria-label="Product images"
          >
            {list.map((img, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show image ${index + 1}`}
                key={`${img.url}-${index}`}
                ref={(el) => (thumbRefs.current[index] = el)}
                className={`product-gallery-thumb-pdgal${index === active ? " product-gallery-thumb-active-pdgal" : ""}`}
                onClick={() => setActive(index)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" loading="lazy" draggable={false} />
              </button>
            ))}
          </div>

          {scrollable && (
            <button
              type="button"
              className="product-gallery-arrow-pdgal product-gallery-arrow-next-pdgal"
              onClick={() => scrollStrip(1)}
              disabled={!canNext}
              aria-label="Scroll thumbnails right"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* ---------- Lightbox ---------- */}
      {mounted &&
        lightboxOpen &&
        createPortal(
          <div
            className="product-gallery-lb-pdgal"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} image viewer`}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <div className="product-gallery-lb-top-pdgal">
              <span className="product-gallery-lb-count-pdgal">
                {active + 1} / {total}
              </span>

              <div className="product-gallery-lb-tools-pdgal">
                <button
                  type="button"
                  onClick={() => setLbZoom((z) => ({ on: !z.on, x: 50, y: 50 }))}
                  aria-label={lbZoom.on ? "Zoom out" : "Zoom in"}
                >
                  {lbZoom.on ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
                </button>
                <button type="button" onClick={closeLightbox} aria-label="Close viewer">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div
              className="product-gallery-lb-stage-pdgal"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={current.url}
                src={current.url}
                alt={current.alt || `${name} - image ${active + 1}`}
                className={`product-gallery-lb-img-pdgal${lbZoom.on ? " product-gallery-lb-img-zoomed-pdgal" : ""}`}
                draggable={false}
                style={{
                  transform: lbZoom.on ? `scale(${LIGHTBOX_ZOOM})` : "scale(1)",
                  transformOrigin: `${lbZoom.x}% ${lbZoom.y}%`,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  const { x, y } = pointInside(e, e.currentTarget);
                  setLbZoom((z) => ({ on: !z.on, x, y }));
                }}
                onMouseMove={(e) => {
                  if (!lbZoom.on) return;
                  const { x, y } = pointInside(e, e.currentTarget);
                  setLbZoom({ on: true, x, y });
                }}
              />
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  className="product-gallery-lb-nav-pdgal product-gallery-lb-prev-pdgal"
                  onClick={() => go(active - 1)}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  type="button"
                  className="product-gallery-lb-nav-pdgal product-gallery-lb-next-pdgal"
                  onClick={() => go(active + 1)}
                  aria-label="Next image"
                >
                  <ChevronRight size={26} />
                </button>

                <div className="product-gallery-lb-thumbs-pdgal">
                  {list.map((img, index) => (
                    <button
                      type="button"
                      key={`lb-${img.url}-${index}`}
                      ref={(el) => (lbThumbRefs.current[index] = el)}
                      className={`product-gallery-lb-thumb-pdgal${index === active ? " product-gallery-lb-thumb-active-pdgal" : ""}`}
                      onClick={() => go(index)}
                      aria-label={`Show image ${index + 1}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt="" draggable={false} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}