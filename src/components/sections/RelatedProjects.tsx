"use client";

import Link from "next/link";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import type { Project } from "@/types";

interface RelatedProjectsProps {
  currentId: string;
  projects: Project[];
}

/**
 * "Keep exploring" rail at the bottom of a case study. Shows the next
 * two projects (ordered) - or fewer if there aren't enough. Skips the
 * current project.
 */
export function RelatedProjects({ currentId, projects }: RelatedProjectsProps) {
  const related = projects
    .filter((p) => p.id !== currentId)
    .sort((a, b) => a.order - b.order)
    .slice(0, 2);

  if (related.length === 0) return null;

  return (
    <section className="project-related" aria-label="Related projects">
      <header className="project-related-head">
        <h2>Keep exploring</h2>
        <Link href="/archive" className="project-related-all">
          All projects <HiOutlineArrowUpRight className="text-base" />
        </Link>
      </header>
      <div className="project-related-grid">
        {related.map((p) => (
          <Link
            key={p.id}
            href={`/archive/${p.id}`}
            className="project-related-card"
            aria-label={p.title}
          >
            <div className="project-related-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.images?.[0] ?? p.image}
                alt=""
                className="project-related-cover-img"
              />
            </div>
            <div className="project-related-body">
              <div className="project-related-meta">
                <span>{p.year}</span>
                <span aria-hidden>·</span>
                <span>{p.category}</span>
              </div>
              <h3 className="project-related-title">{p.title}</h3>
              <p className="project-related-tagline">{p.tagline}</p>
              <span className="project-related-cta">
                Read case study <HiOutlineArrowUpRight className="text-base" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
