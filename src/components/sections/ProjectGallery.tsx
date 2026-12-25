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
 * Two-part bento gallery:
 * - Left: 1 large hero image
 * - Right: 2x2 grid of up to 4 additional images (with +N more on the 4th tile if > 5 total)
 * Falls back cleanly to a single full-width hero if there is only 1 image.
 */
export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(0);
  const safeImages = images.length > 0 ? images : [];
  const hero = safeImages[0];
  const sideImages = safeImages.slice(1, 5);
  const hasSide = sideImages.length > 0;
  const extraCount = Math.max(0, safeImages.length - 5);

  const openAt = (i: number) => {
    setStart(i);
    setOpen(true);
  };

  if (!hero) return null;

  return (
    <section className="project-gallery" aria-label={`${title} gallery`}>
      <div
        className={`project-bento ${hasSide ? "project-bento--split" : "project-bento--single"}`}
      >
        <button
          type="button"
          onClick={() => openAt(0)}
          className="project-bento-hero"
          aria-label="Open gallery at first image"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero} alt="" className="project-bento-img" />
          <span className="project-gallery-hero-zoom" aria-hidden>
            <HiOutlinePlay className="text-base" />
            <span>View gallery</span>
          </span>
        </button>

        {hasSide ? (
          <div className={`project-bento-grid project-bento-grid--${sideImages.length}`}>
            {sideImages.map((src, idx) => {
              const isMoreTile = idx === 3 && extraCount > 0;
              return (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => openAt(idx + 1)}
                  className={`project-bento-tile ${isMoreTile ? "project-bento-tile--more" : ""}`}
                  aria-label={`Open image ${idx + 2} of ${safeImages.length}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="project-bento-img" />
                  {isMoreTile ? (
                    <span className="project-gallery-thumb-more-overlay" aria-hidden>
                      <span className="project-gallery-thumb-more-icon">
                        <HiOutlinePlus />
                      </span>
                      <span className="project-gallery-thumb-more-text">
                        {extraCount} more
                      </span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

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
