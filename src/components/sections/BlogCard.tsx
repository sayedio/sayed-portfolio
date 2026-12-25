"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import type { BlogPost } from "@/types";
import { BlogCover } from "@/components/sections/BlogCover";

interface BlogCardProps {
  post: BlogPost;
  /** "compact" hides the excerpt and tightens padding; used on the home Lab. */
  variant?: "compact" | "full";
  className?: string;
}

/**
 * Reusable card used by the home-page Lab section and the /blogs index.
 * Routes to `/blogs/[id]`, falling back to `/blogs/[slug]` if id is missing.
 */
export function BlogCard({
  post,
  variant = "compact",
  className = "",
}: BlogCardProps) {
  const href = `/blogs/${post.id || post.slug}`;
  const isCompact = variant === "compact";

  return (
    <Link
      href={href}
      className={`group block transition-colors hover:bg-white/[0.02] rounded-xl ${
        isCompact ? "p-[14px]" : "p-6"
      } ${className}`}
    >
      <div
        className={`w-full ${
          isCompact ? "aspect-[1.6]" : "aspect-[16/9]"
        } bg-[#090A0D] border border-[#1A1E28] rounded-2xl mb-4 sm:mb-6 relative overflow-hidden flex items-center justify-center transition-colors group-hover:border-[#2A3140]`}
      >
        <BlogCover post={post} />
      </div>
      <div className="flex items-center gap-2 mb-2 min-w-0">
        <h3
          className={`font-medium tracking-tight mb-0 min-w-0 ${
            isCompact
              ? "text-white text-lg sm:text-xl truncate"
              : "text-white text-xl sm:text-2xl"
          }`}
          title={isCompact ? post.title : undefined}
        >
          {post.title}
        </h3>
        {post.isNew ? (
          <span
            className="inline-block w-2.5 h-2.5 rounded-full bg-[#00A3FF] shrink-0"
            aria-label="New post"
          />
        ) : null}
      </div>
      <div className="flex items-center gap-3 text-[#888] text-sm">
        <span>{post.date}</span>
        {post.readMinutes ? (
          <>
            <span aria-hidden>·</span>
            <span>{post.readMinutes} min read</span>
          </>
        ) : null}
        {!isCompact ? (
          <>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1 text-[var(--color-primary)] transition-transform group-hover:translate-x-0.5">
              Read <FiArrowUpRight className="text-base" />
            </span>
          </>
        ) : null}
      </div>
      {!isCompact && post.excerpt ? (
        <p className="mt-3 text-[#a8b0bf] text-sm sm:text-base leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
      ) : null}
    </Link>
  );
}
