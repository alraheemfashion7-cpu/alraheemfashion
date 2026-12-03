"use client";

import { useEffect, useRef, useState } from "react";
import {
  ImagePlus,
  Trash2,
  Star,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  UploadCloud,
} from "lucide-react";

const MAX_IMAGES = 10;
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

const sameFile = (a, b) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

export default function ProductImagesField({ existing = [], required = false }) {
  const inputRef = useRef(null);
  const counter = useRef(0);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const [items, setItems] = useState(() =>
    existing.map((img) => ({
      uid: `e-${img.id}`,
      kind: "existing",
      id: img.id,
      url: img.image_url,
      name: img.alt_text || "Product image",
    }))
  );
  const itemsRef = useRef(items);

  // Keep the real <input type="file"> in sync with the new files in the list
  function syncInput(list) {
    const input = inputRef.current;
    if (!input) return;
    const dt = new DataTransfer();
    list.filter((i) => i.kind === "new").forEach((i) => dt.items.add(i.file));
    input.files = dt.files;
  }

  useEffect(() => {
    itemsRef.current = items;
    syncInput(items);
  }, [items]);

  // free preview URLs on unmount
  useEffect(
    () => () =>
      itemsRef.current.forEach((i) => i.kind === "new" && URL.revokeObjectURL(i.url)),
    []
  );

  function addFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const problems = [];
    const accepted = [];
    let room = MAX_IMAGES - items.length;

    for (const file of incoming) {
      if (!ALLOWED.includes(file.type)) {
        problems.push(`${file.name}: only JPG, PNG or WebP allowed`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        problems.push(`${file.name}: larger than 5 MB`);
        continue;
      }
      const duplicate =
        items.some((i) => i.kind === "new" && sameFile(i.file, file)) ||
        accepted.some((i) => sameFile(i.file, file));
      if (duplicate) continue;

      if (room <= 0) {
        problems.push(`Maximum ${MAX_IMAGES} images allowed`);
        break;
      }

      accepted.push({
        uid: `n-${counter.current++}`,
        kind: "new",
        file,
        url: URL.createObjectURL(file),
        name: file.name,
      });
      room--;
    }

    setError(problems.join("  •  "));

    if (accepted.length > 0) setItems((prev) => [...prev, ...accepted]);
    else syncInput(items); // nothing accepted: restore the input's files
  }

  function removeItem(uid) {
    setItems((prev) => {
      const target = prev.find((i) => i.uid === uid);
      if (target?.kind === "new") URL.revokeObjectURL(target.url);
      return prev.filter((i) => i.uid !== uid);
    });
    setError("");
  }

  function makeMain(uid) {
    setItems((prev) => {
      const target = prev.find((i) => i.uid === uid);
      return target ? [target, ...prev.filter((i) => i.uid !== uid)] : prev;
    });
  }

  function move(uid, direction) {
    setItems((prev) => {
      const index = prev.findIndex((i) => i.uid === uid);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[next]] = [copy[next], copy[index]];
      return copy;
    });
  }

  // build the ordered tokens for the server
  let newIndex = 0;
  const tokens = items.map((i) => (i.kind === "existing" ? `e:${i.id}` : `n:${newIndex++}`));

  return (
    <div className="product-images-prodimg">
      <input type="hidden" name="images_included" value="1" />
      {tokens.map((token) => (
        <input type="hidden" name="image_order" value={token} key={token} />
      ))}

      <div
        className={`product-images-drop-prodimg${dragging ? " product-images-drop-active-prodimg" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <div className="product-images-drop-icon-prodimg">
          <UploadCloud size={26} aria-hidden="true" />
        </div>

        <div className="product-images-drop-copy-prodimg">
          <label htmlFor="images">
            {items.length > 0 ? "Add More Images" : "Product Images"}
            {required ? (
              <span className="product-required-prodform">*</span>
            ) : (
              <span className="product-optional-prodform">Optional</span>
            )}
          </label>
          <p>
            Drag &amp; drop or browse. JPG, PNG or WebP, up to 5 MB each, max {MAX_IMAGES} images.
            The first image is the main image.
          </p>
        </div>

        <label htmlFor="images" className="product-images-browse-prodimg">
          <ImagePlus size={17} aria-hidden="true" />
          <span>Choose Images</span>
        </label>

        <input
          ref={inputRef}
          id="images"
          name="images"
          type="file"
          multiple
          required={required}
          accept="image/jpeg,image/png,image/webp"
          className="product-images-input-prodimg"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {error && (
        <div className="product-images-error-prodimg" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {items.length > 0 && (
        <>
          <div className="product-images-meta-prodimg">
            <strong>
              {items.length} / {MAX_IMAGES} images
            </strong>
            <span>Use the arrows to reorder. The star makes an image the main one.</span>
          </div>

          <div className="product-images-grid-prodimg">
            {items.map((item, index) => (
              <div
                className={`product-images-card-prodimg${index === 0 ? " product-images-card-main-prodimg" : ""}`}
                key={item.uid}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.url} alt={item.name} />

                <div className="product-images-badges-prodimg">
                  {index === 0 && <span className="product-images-badge-main-prodimg">Main</span>}
                  {item.kind === "new" && <span className="product-images-badge-new-prodimg">New</span>}
                </div>

                <div className="product-images-actions-prodimg">
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => makeMain(item.uid)}
                      title="Make main image"
                      aria-label="Make main image"
                    >
                      <Star size={15} aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => move(item.uid, -1)}
                    disabled={index === 0}
                    title="Move earlier"
                    aria-label="Move earlier"
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(item.uid, 1)}
                    disabled={index === items.length - 1}
                    title="Move later"
                    aria-label="Move later"
                  >
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="product-images-delete-prodimg"
                    onClick={() => removeItem(item.uid)}
                    title="Remove image"
                    aria-label="Remove image"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}