"use client";

import Link from "next/link";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import type { BlogPost } from "@/types";
import { BlogCover } from "@/components/sections/BlogCover";

interface BlogListCardProps {
  post: BlogPost;
  highlightQuery?: string;
}

/**
 * Horizontal list-view card: cover on the left, info on the right.
 * Designed for the `/blogs` index. Search hits get a subtle highlight in
 * the title (case-insensitive substring, escaped).
 */
export function BlogListCard({ post, highlightQuery }: BlogListCardProps) {
  const href = `/blogs/${post.id || post.slug}`;
  const q = highlightQuery?.trim() ?? "";

  return (
    <Link
      href={href}
      className="blog-list-card group"
      aria-label={post.title}
    >
      <div className="blog-list-card-cover" aria-hidden>
        <BlogCover post={post} />
      </div>
      <div className="blog-list-card-body">
        <div className="blog-list-card-meta">
          <span className="blog-list-card-date">{post.date}</span>
          {post.readMinutes ? (
            <>
              <span className="blog-list-card-dot" aria-hidden>
                ·
              </span>
              <span>{post.readMinutes} min read</span>
            </>
          ) : null}
          {post.featured ? (
            <span className="blog-list-card-featured">Featured</span>
          ) : null}
        </div>
        <h3 className="blog-list-card-title">
          {q ? <Highlight text={post.title} query={q} /> : post.title}
        </h3>
        {post.excerpt ? (
          <p className="blog-list-card-excerpt">{post.excerpt}</p>
        ) : null}
        <div className="blog-list-card-foot">
          {post.tags && post.tags.length > 0 ? (
            <ul className="blog-list-card-tags">
              {post.tags.slice(0, 3).map((tag) => (
                <li key={tag} className="blog-list-card-tag">
                  {q ? <Highlight text={tag} query={q} /> : tag}
                </li>
              ))}
              {post.tags.length > 3 ? (
                <li className="blog-list-card-tag blog-list-card-tag--muted">
                  +{post.tags.length - 3}
                </li>
              ) : null}
            </ul>
          ) : (
            <span />
          )}
          <span className="blog-list-card-cta">
            Read <HiOutlineArrowUpRight className="text-base" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="blog-list-card-mark">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
