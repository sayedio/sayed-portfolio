"use client";

import { useMemo, useState } from "react";
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineXMark,
} from "react-icons/hi2";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";
import { ProjectListCard } from "@/components/sections/ProjectListCard";
import type { Project, ProjectStatus } from "@/types";

type SortOrder = "newest" | "oldest" | "az" | "za";

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "Title A → Z" },
  { value: "za", label: "Title Z → A" },
];

const STATUS_OPTIONS: { value: ProjectStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "live", label: "Live" },
  { value: "beta", label: "Beta" },
  { value: "archived", label: "Archived" },
];

const TOP_CATEGORIES_VISIBLE = 5;
const TOP_SERVICES_VISIBLE = 5;

interface ProjectIndexProps {
  projects: Project[];
}

interface Facet {
  name: string;
  count: number;
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeService, setActiveService] = useState<string | null>(null);
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | "all">("all");
  const [sort, setSort] = useState<SortOrder>("newest");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryFacets = useMemo<Facet[]>(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      if (!p.category) continue;
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [projects]);

  const serviceFacets = useMemo<Facet[]>(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const s of p.services ?? []) {
        counts.set(s, (counts.get(s) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [projects]);

  const visibleCategories = showAllCategories
    ? categoryFacets
    : categoryFacets.slice(0, TOP_CATEGORIES_VISIBLE);
  const visibleServices = showAllServices
    ? serviceFacets
    : serviceFacets.slice(0, TOP_SERVICES_VISIBLE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = projects;
    if (activeCategory) {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (activeService) {
      list = list.filter((p) => (p.services ?? []).includes(activeService));
    }
    if (activeStatus !== "all") {
      list = list.filter((p) => p.status === activeStatus);
    }
    if (q) {
      list = list.filter((p) => {
        const haystack = [
          p.title,
          p.tagline,
          p.description,
          p.category,
          p.client ?? "",
          p.role ?? "",
          ...(p.services ?? []),
          ...p.techStack.map((t) => t.name),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }
    const sorted = list.slice();
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => b.order - a.order || b.year.localeCompare(a.year));
        break;
      case "oldest":
        sorted.sort((a, b) => a.order - b.order || a.year.localeCompare(b.year));
        break;
      case "az":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    return sorted;
  }, [projects, query, activeCategory, activeService, activeStatus, sort]);

  const hasFilters =
    activeCategory !== null ||
    activeService !== null ||
    activeStatus !== "all" ||
    query.trim().length > 0;

  const totalCount = projects.length;
  const clearAll = () => {
    setQuery("");
    setActiveCategory(null);
    setActiveService(null);
    setActiveStatus("all");
  };

  return (
    <div className="project-index">
      <button
        type="button"
        className="project-index-filters-trigger"
        onClick={() => setMobileFiltersOpen((v) => !v)}
        aria-expanded={mobileFiltersOpen}
      >
        <HiOutlineAdjustmentsHorizontal className="text-base" />
        {mobileFiltersOpen ? "Hide filters" : "Filters"}
        {hasFilters ? (
          <span className="project-index-filters-count">
            {[
              activeCategory !== null,
              activeService !== null,
              activeStatus !== "all",
              query.trim().length > 0,
            ].filter(Boolean).length}
          </span>
        ) : null}
      </button>

      <aside
        className={`project-index-side ${mobileFiltersOpen ? "is-open" : ""}`}
        aria-label="Filters"
      >
        <div className="project-index-side-head">
          <span className="project-index-side-eyebrow">Filters</span>
          {hasFilters ? (
            <button
              type="button"
              className="project-index-side-clear"
              onClick={clearAll}
            >
              <HiOutlineXMark className="text-sm" /> Clear
            </button>
          ) : null}
        </div>

        <section
          className="project-index-side-section"
          aria-label="Status"
        >
          <h2 className="project-index-side-title">Status</h2>
          <ul className="project-index-side-options">
            {STATUS_OPTIONS.map((opt) => (
              <li key={opt.value}>
                <button
                  type="button"
                  onClick={() => setActiveStatus(opt.value)}
                  className={`project-index-tag ${
                    activeStatus === opt.value ? "is-active" : ""
                  }`}
                >
                  <span className="project-index-tag-label">{opt.label}</span>
                  <span className="project-index-tag-count">
                    {opt.value === "all"
                      ? totalCount
                      : projects.filter((p) => p.status === opt.value).length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="project-index-side-section"
          aria-label="Categories"
        >
          <h2 className="project-index-side-title">Category</h2>
          <ul className="project-index-side-options">
            <li>
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={`project-index-tag ${
                  activeCategory === null ? "is-active" : ""
                }`}
              >
                <span className="project-index-tag-label">All categories</span>
                <span className="project-index-tag-count">{totalCount}</span>
              </button>
            </li>
            {visibleCategories.map((f) => (
              <li key={f.name}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCategory((prev) => (prev === f.name ? null : f.name))
                  }
                  className={`project-index-tag ${
                    activeCategory === f.name ? "is-active" : ""
                  }`}
                >
                  <span className="project-index-tag-label">{f.name}</span>
                  <span className="project-index-tag-count">{f.count}</span>
                </button>
              </li>
            ))}
          </ul>
          {categoryFacets.length - TOP_CATEGORIES_VISIBLE > 0 ? (
            <button
              type="button"
              className="project-index-side-more"
              onClick={() => setShowAllCategories((v) => !v)}
            >
              {showAllCategories
                ? "Show fewer"
                : `Show ${
                    categoryFacets.length - TOP_CATEGORIES_VISIBLE
                  } more`}
            </button>
          ) : null}
        </section>

        {serviceFacets.length > 0 ? (
          <section
            className="project-index-side-section"
            aria-label="Services"
          >
            <h2 className="project-index-side-title">Services</h2>
            <ul className="project-index-side-options">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className={`project-index-tag ${
                    activeService === null ? "is-active" : ""
                  }`}
                >
                  <span className="project-index-tag-label">All services</span>
                  <span className="project-index-tag-count">{totalCount}</span>
                </button>
              </li>
              {visibleServices.map((f) => (
                <li key={f.name}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveService((prev) =>
                        prev === f.name ? null : f.name,
                      )
                    }
                    className={`project-index-tag ${
                      activeService === f.name ? "is-active" : ""
                    }`}
                  >
                    <span className="project-index-tag-label">{f.name}</span>
                    <span className="project-index-tag-count">{f.count}</span>
                  </button>
                </li>
              ))}
            </ul>
            {serviceFacets.length - TOP_SERVICES_VISIBLE > 0 ? (
              <button
                type="button"
                className="project-index-side-more"
                onClick={() => setShowAllServices((v) => !v)}
              >
                {showAllServices
                  ? "Show fewer"
                  : `Show ${
                      serviceFacets.length - TOP_SERVICES_VISIBLE
                    } more`}
              </button>
            ) : null}
          </section>
        ) : null}
      </aside>

      <section className="project-index-main" aria-label="Projects">
        <div className="project-index-toolbar">
          <div className="project-index-toolbar-search">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search projects, tech, services…"
              ariaLabel="Search projects"
            />
          </div>
          <div className="project-index-toolbar-sort">
            <Select
              value={sort}
              onChange={setSort}
              options={SORT_OPTIONS}
              ariaLabel="Sort projects"
            />
          </div>
        </div>

        <div className="project-index-summary">
          <span className="project-index-summary-count">
            {filtered.length === totalCount
              ? `${totalCount} ${totalCount === 1 ? "project" : "projects"}`
              : `${filtered.length} of ${totalCount} ${
                  totalCount === 1 ? "project" : "projects"
                }`}
          </span>
          {activeCategory || activeService || activeStatus !== "all" ? (
            <span className="project-index-summary-active">
              {activeStatus !== "all" ? activeStatus : null}
              {activeCategory ? (
                <>
                  {activeStatus !== "all" ? " · " : ""}
                  {activeCategory}
                </>
              ) : null}
              {activeService ? (
                <>
                  {(activeStatus !== "all" || activeCategory) ? " · " : ""}
                  {activeService}
                </>
              ) : null}
              <button
                type="button"
                onClick={clearAll}
                aria-label="Clear filters"
                className="project-index-summary-clear"
              >
                <HiOutlineXMark />
              </button>
            </span>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="project-index-empty">
            <h3>No projects match your filters</h3>
            <p>
              Try a different search term or clear the active filters to see
              everything we&apos;ve built.
            </p>
            <button
              type="button"
              className="project-index-empty-btn"
              onClick={clearAll}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="project-index-list">
            {filtered.map((project) => (
              <li key={project.id}>
                <ProjectListCard
                  project={project}
                  highlightQuery={query}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
