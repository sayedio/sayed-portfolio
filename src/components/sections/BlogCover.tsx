"use client";

import { useMemo, type CSSProperties } from "react";
import { getIcon } from "@/lib/icon-registry";
import type { BlogPost } from "@/types";
import "./BlogCover.css";

interface BlogCoverProps {
  post: BlogPost;
  /** When true, the cover renders larger (used on the single-post hero). */
  large?: boolean;
}

/**
 * Renders the cover graphic for a blog post based on `post.cover.type`. Used
 * both inside the small `BlogCard` and on the `/blogs/[id]` hero.
 */
export function BlogCover({ post, large = false }: BlogCoverProps) {
  const cover = post.cover;
  if (!cover) return null;

  const heightClass = large ? "min-h-[280px] sm:min-h-[360px]" : "h-full";

  switch (cover.type as string) {
    case "vercel":
      return <VercelCover label={cover.iconLabel} large={large} />;
    case "twitter":
      return <TwitterCover title={post.title} large={large} />;
    case "icon-svg":
      return <SvgIconCover d={cover.iconSvg} large={large} />;
    case "image":
      return cover.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      ) : null;
    case "icon-box":
    case "logo":
      return (
        <BrandCover
          icon={cover.icon}
          label={cover.iconLabel ?? cover.label ?? post.title}
          subtitle={cover.subtitle ?? post.tags?.[0]}
          seed={post.id || post.slug || post.title}
          order={post.order}
          large={large}
        />
      );
    case "none":
    default:
      return (
      <div
        className={`${heightClass} w-full flex items-center justify-center text-[var(--color-on-surface-variant)] text-xs uppercase tracking-widest`}
      >
          {large ? "" : "No cover"}
        </div>
      );
  }
}

function VercelCover({
  label,
  large,
}: {
  label?: string;
  large?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center h-full w-full font-mono tracking-widest text-[var(--color-on-surface-variant)] ${
        large ? "text-sm" : "text-xs"
      }`}
    >
      <div className="flex items-center gap-4">
        <span
          className={`${
            large ? "w-8 h-8" : "w-6 h-6"
          } rounded-full border border-[var(--color-on-surface-variant)] flex items-center justify-center shrink-0`}
        >
          ↕
        </span>
        <div
          className={`w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-x-transparent border-b-[var(--color-on-surface-variant)] shrink-0`}
        />
        <div
          className={`flex flex-col ${
            large ? "text-[10px] sm:text-xs" : "text-[8px] sm:text-[10px]"
          } leading-tight`}
        >
          <span>{(label ?? "VERCEL INC.").toUpperCase()} {"//"} 2025</span>
          <span>OPEN SOURCE SOFTWARE PROGRAM</span>
        </div>
      </div>
    </div>
  );
}

function TwitterCover({
  title,
  large,
}: {
  title: string;
  large?: boolean;
}) {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div
        className={`${
          large ? "w-[90%] max-w-[480px] aspect-[2/1]" : "w-[85%] max-w-[280px] aspect-[2/1]"
        } bg-[var(--color-surface-container)] rounded-xl border border-[var(--color-outline-variant)] flex items-center px-4 md:px-6 shadow-xl`}
      >
        <div
          className={`${
            large ? "w-14 h-14" : "w-10 h-10"
          } rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 mr-4 flex-shrink-0`}
        />
        <div className="flex flex-col">
          <span
            className={`text-[var(--color-on-surface)] ${
              large ? "text-base" : "text-sm"
            } font-semibold flex items-center gap-1.5`}
          >
            {title.replace(/^Followed by\s+/i, "")}
            <span
              className={`${
                large ? "w-4 h-4" : "w-3.5 h-3.5"
              } bg-blue-500 rounded-full flex items-center justify-center shadow-md`}
            >
              <svg
                width="8"
                height="8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          </span>
          <span className="text-[var(--color-on-surface-variant)] text-xs">
            @{title.replace(/^Followed by\s+/i, "")}
          </span>
          <div
            className={`${
              large ? "text-xs" : "text-[10px]"
            } text-[var(--color-on-surface-variant)] mt-1.5`}
          >
            Follows you
          </div>
        </div>
      </div>
    </div>
  );
}

function SvgIconCover({ d, large }: { d?: string; large?: boolean }) {
  if (!d) return null;
  return (
    <div className="flex items-center justify-center h-full w-full text-[var(--color-on-surface)]">
      <svg
        width={large ? 96 : 64}
        height={large ? 96 : 64}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
    </div>
  );
}

const BRAND_PALETTES = [
  { a: "#8b5cf6", b: "#22d3ee" },
  { a: "#0ea5e9", b: "#34d399" },
  { a: "#f59e0b", b: "#f43f5e" },
  { a: "#ec4899", b: "#8b5cf6" },
] as const;

function paletteFor(seed: string, order?: number) {
  if (typeof order === "number" && Number.isFinite(order) && order >= 1) {
    return BRAND_PALETTES[(order - 1) % BRAND_PALETTES.length];
  }
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return BRAND_PALETTES[Math.abs(hash) % BRAND_PALETTES.length];
}

function BrandCover({
  icon,
  label,
  subtitle,
  seed,
  order,
  large,
}: {
  icon?: string;
  label: string;
  subtitle?: string;
  seed: string;
  order?: number;
  large?: boolean;
}) {
  const Icon = useMemo(() => (icon ? getIcon(icon) : null), [icon]);
  const palette = paletteFor(seed, order);

  return (
    <div
      className={`brand-cover ${large ? "brand-cover--large" : ""}`}
      style={{ "--bc-a": palette.a, "--bc-b": palette.b } as CSSProperties}
    >
      <div className="brand-cover-grid" aria-hidden />
      <div className="brand-cover-glow" aria-hidden />
      <div className="brand-cover-content">
        <span className="brand-cover-tile">
          {Icon ? <Icon /> : <span className="brand-cover-initial">{label.charAt(0)}</span>}
        </span>
        <span className="brand-cover-label">{label}</span>
        {subtitle ? <span className="brand-cover-subtitle">{subtitle}</span> : null}
      </div>
    </div>
  );
}
