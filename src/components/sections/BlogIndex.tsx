"use client";

import { useMemo, useState } from "react";
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineXMark,
} from "react-icons/hi2";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";
import { BlogListCard } from "@/components/sections/BlogListCard";
import type { BlogPost } from "@/types";

type SortOrder = "newest" | "oldest" | "az" | "za";

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "Title A → Z" },
  { value: "za", label: "Title Z → A" },
];

const TOP_TAGS_VISIBLE = 5;

interface BlogIndexProps {
  posts: BlogPost[];
  /** Optional pre-selected tag id (e.g. from a URL param). */
  initialTag?: string | null;
}

interface TagFacet {
  tag: string;
  count: number;
}

/**
 * Two-column blog index: filters sidebar (left) + main content (right)
 * with a search/sort toolbar and a list of horizontal cards.
 */
export function BlogIndex({ posts, initialTag = null }: BlogIndexProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(initialTag);
  const [sort, setSort] = useState<SortOrder>("newest");
  const [showAllTags, setShowAllTags] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const facets = useMemo<TagFacet[]>(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      for (const t of p.tags ?? []) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }, [posts]);

  const visibleFacets = useMemo(
    () =>
      showAllTags ? facets : facets.slice(0, TOP_TAGS_VISIBLE),
    [facets, showAllTags],
  );
  const hiddenFacetCount = facets.length - TOP_TAGS_VISIBLE;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = posts;
    if (activeTag) {
      list = list.filter((p) => (p.tags ?? []).includes(activeTag));
    }
    if (q) {
      list = list.filter((p) => {
        const haystack = [
          p.title,
          p.excerpt,
          p.author ?? "",
          ...(p.tags ?? []),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }
    const sorted = list.slice();
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => b.order - a.order || b.date.localeCompare(a.date));
        break;
      case "oldest":
        sorted.sort((a, b) => a.order - b.order || a.date.localeCompare(b.date));
        break;
      case "az":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    return sorted;
  }, [posts, query, activeTag, sort]);

  const hasFilters = activeTag !== null || query.trim().length > 0;
  const totalCount = posts.length;

  const clearAll = () => {
    setQuery("");
    setActiveTag(null);
  };

  return (
    <div className="blog-index">
      <button
        type="button"
        className="blog-index-filters-trigger"
        onClick={() => setMobileFiltersOpen((v) => !v)}
        aria-expanded={mobileFiltersOpen}
      >
        <HiOutlineAdjustmentsHorizontal className="text-base" />
        {mobileFiltersOpen ? "Hide filters" : "Filters"}
        {activeTag ? (
          <span className="blog-index-filters-count">1</span>
        ) : null}
      </button>

      <aside
        className={`blog-index-side ${mobileFiltersOpen ? "is-open" : ""}`}
        aria-label="Filters"
      >
        <div className="blog-index-side-head">
          <span className="blog-index-side-eyebrow">Filters</span>
          {hasFilters ? (
            <button
              type="button"
              className="blog-index-side-clear"
              onClick={clearAll}
            >
              <HiOutlineXMark className="text-sm" /> Clear
            </button>
          ) : null}
        </div>

        <section className="blog-index-side-section" aria-label="Topics">
          <h2 className="blog-index-side-title">Topics</h2>
          <ul className="blog-index-tags">
            <li>
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                className={`blog-index-tag ${
                  activeTag === null ? "is-active" : ""
                }`}
              >
                <span className="blog-index-tag-label">All posts</span>
                <span className="blog-index-tag-count">{totalCount}</span>
              </button>
            </li>
            {visibleFacets.map((f) => (
              <li key={f.tag}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveTag((prev) => (prev === f.tag ? null : f.tag))
                  }
                  className={`blog-index-tag ${
                    activeTag === f.tag ? "is-active" : ""
                  }`}
                >
                  <span className="blog-index-tag-label">{f.tag}</span>
                  <span className="blog-index-tag-count">{f.count}</span>
                </button>
              </li>
            ))}
          </ul>
          {hiddenFacetCount > 0 ? (
            <button
              type="button"
              className="blog-index-side-more"
              onClick={() => setShowAllTags((v) => !v)}
            >
              {showAllTags
                ? "Show fewer"
                : `Show ${hiddenFacetCount} more topic${
                    hiddenFacetCount === 1 ? "" : "s"
                  }`}
            </button>
          ) : null}
        </section>
      </aside>

      <section className="blog-index-main" aria-label="Posts">
        <div className="blog-index-toolbar">
          <div className="blog-index-toolbar-search">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search posts, tags, authors…"
              ariaLabel="Search blog posts"
            />
          </div>
          <div className="blog-index-toolbar-sort">
            <Select
              value={sort}
              onChange={setSort}
              options={SORT_OPTIONS}
              ariaLabel="Sort posts"
            />
          </div>
        </div>

        <div className="blog-index-summary">
          <span className="blog-index-summary-count">
            {filtered.length === totalCount
              ? `${totalCount} ${totalCount === 1 ? "post" : "posts"}`
              : `${filtered.length} of ${totalCount} ${
                  totalCount === 1 ? "post" : "posts"
                }`}
          </span>
          {activeTag ? (
            <span className="blog-index-summary-active">
              in <strong>{activeTag}</strong>
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                aria-label="Clear topic filter"
                className="blog-index-summary-clear"
              >
                <HiOutlineXMark />
              </button>
            </span>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="blog-index-empty">
            <h3>No posts match your filters</h3>
            <p>
              Try a different search term or clear the active topic to see
              everything we&apos;ve written.
            </p>
            <button
              type="button"
              className="blog-index-empty-btn"
              onClick={clearAll}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="blog-index-list">
            {filtered.map((post) => (
              <li key={post.id}>
                <BlogListCard post={post} highlightQuery={query} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
