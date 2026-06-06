"use client";

import { useState } from "react";
import {
  HiOutlinePhoto,
  HiOutlinePlay,
  HiOutlinePlus,
} from "react-icons/hi2";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

/**
 * Case-study image gallery. Shows the first image as a large hero (capped at
 * 75vh so it never dominates the viewport), with up to three thumbnails
 * beneath. A "+N more" tile is rendered as a real preview of the next image
 * so the visitor immediately understands that more photos exist; it opens
 * the lightbox at that index. If the project has four images or fewer, the
 * +N tile is omitted entirely.
 */
export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(0);
  const safeImages = images.length > 0 ? images : [];
  const hero = safeImages[0];
  // Up to three visible thumbs; remaining count is hidden behind the +N tile.
  const thumbs = safeImages.slice(1, 4);
  // The image that the +N tile previews (the first one NOT in `thumbs`).
  const nextPreview = safeImages[4];
  // Show the +N tile only when there are more than the hero + 3 thumbs.
  const showMoreTile = safeImages.length > 4;
  // How many *additional* photos are still hidden behind the +N tile.
  const extraCount = Math.max(0, safeImages.length - 4);

  const openAt = (i: number) => {
    setStart(i);
    setOpen(true);
  };

  if (!hero) return null;

  return (
    <section className="project-gallery" aria-label={`${title} gallery`}>
      <button
        type="button"
        onClick={() => openAt(0)}
        className="project-gallery-hero"
        aria-label="Open gallery at first image"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero} alt="" className="project-gallery-hero-img" />
        <span className="project-gallery-hero-zoom" aria-hidden>
          <HiOutlinePlay className="text-base" />
          <span>View gallery</span>
        </span>
      </button>

      {thumbs.length > 0 ? (
        <div className="project-gallery-thumbs">
          {thumbs.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => openAt(i + 1)}
              className="project-gallery-thumb"
              aria-label={`Open image ${i + 2} of ${safeImages.length}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="project-gallery-thumb-img" />
            </button>
          ))}
          {showMoreTile && nextPreview ? (
            <button
              type="button"
              onClick={() => openAt(4)}
              className="project-gallery-thumb project-gallery-thumb--more"
              aria-label={`Open image 5 of ${safeImages.length}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={nextPreview}
                alt=""
                className="project-gallery-thumb-img"
              />
              <span className="project-gallery-thumb-more-overlay" aria-hidden>
                <span className="project-gallery-thumb-more-icon">
                  <HiOutlinePlus />
                </span>
                <span className="project-gallery-thumb-more-text">
                  {extraCount} more
                </span>
              </span>
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="project-gallery-actions">
        <button
          type="button"
          onClick={() => openAt(0)}
          className="project-gallery-view"
        >
          <HiOutlinePhoto className="text-base" />
          View all {safeImages.length} {safeImages.length === 1 ? "photo" : "photos"}
        </button>
      </div>

      <ImageLightbox
        images={safeImages}
        startIndex={start}
        open={open}
        onClose={() => setOpen(false)}
        label={title}
      />
    </section>
  );
}
