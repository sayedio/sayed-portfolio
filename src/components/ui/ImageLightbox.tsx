"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineXMark,
} from "react-icons/hi2";

interface ImageLightboxProps {
  /** Image URLs in display order. The first entry opens by default. */
  images: string[];
  /** Index to open at. */
  startIndex?: number;
  /** When set, controls the open state. */
  open: boolean;
  onClose: () => void;
  /** Called when the user navigates with arrows/keyboard. */
  onIndexChange?: (i: number) => void;
  /** Optional accessible label (e.g. project title). */
  label?: string;
  /** Optional content rendered as a footer caption. */
  footer?: ReactNode;
}

/**
 * Universal full-screen image lightbox with keyboard + click navigation.
 * Used by the project case-study page to walk through every project image
 * - designed to scale from 1 to many without layout churn.
 */
export function ImageLightbox({
  images,
  startIndex = 0,
  open,
  onClose,
  onIndexChange,
  label,
  footer,
}: ImageLightboxProps) {
  const safeStart = clamp(startIndex, 0, Math.max(0, images.length - 1));
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const lastStartRef = useRef(startIndex);
  const index = manualIndex ?? safeStart;
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (next: number) => {
      if (images.length === 0) return;
      const wrapped = (next + images.length) % images.length;
      lastStartRef.current = wrapped;
      setManualIndex(wrapped);
      onIndexChange?.(wrapped);
    },
    [images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    lastFocusRef.current = (document.activeElement as HTMLElement) ?? null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, go, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Move focus into the dialog for screen readers / keyboard users.
    const id = requestAnimationFrame(() => dialogRef.current?.focus());
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
      lastFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (startIndex !== lastStartRef.current) {
      lastStartRef.current = startIndex;
      // Defer to avoid a synchronous setState in the effect body.
      const id = requestAnimationFrame(() => setManualIndex(null));
      return () => cancelAnimationFrame(id);
    }
  }, [startIndex]);

  if (!open || images.length === 0) return null;
  const current = images[index];
  const hasMultiple = images.length > 1;

  return (
    <div
      className="ui-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={label ? `${label} - image ${index + 1} of ${images.length}` : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="ui-lightbox-stage"
      >
        <div className="ui-lightbox-topbar">
          <span className="ui-lightbox-counter">
            {index + 1} <span className="ui-lightbox-counter-sep">/</span>{" "}
            {images.length}
          </span>
          {label ? (
            <span className="ui-lightbox-label">{label}</span>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="ui-lightbox-btn ui-lightbox-btn--icon"
            aria-label="Close gallery"
          >
            <HiOutlineXMark />
          </button>
        </div>

        <div className="ui-lightbox-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current}
            src={current}
            alt=""
            className="ui-lightbox-image"
            draggable={false}
          />
        </div>

        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="ui-lightbox-btn ui-lightbox-btn--nav ui-lightbox-btn--prev"
              aria-label="Previous image"
            >
              <HiOutlineArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="ui-lightbox-btn ui-lightbox-btn--nav ui-lightbox-btn--next"
              aria-label="Next image"
            >
              <HiOutlineArrowRight />
            </button>
          </>
        ) : null}

        <div className="ui-lightbox-thumbs" aria-hidden={!hasMultiple}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              className={`ui-lightbox-thumb ${i === index ? "is-active" : ""}`}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="ui-lightbox-thumb-img" />
            </button>
          ))}
        </div>

        {footer ? <div className="ui-lightbox-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}
