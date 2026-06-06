"use client";

import Link from "next/link";
import {
  HiOutlineArrowUpRight,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineSparkles,
} from "react-icons/hi2";
import type { Project, ProjectStatus } from "@/types";

const STATUS_STYLES: Record<
  ProjectStatus,
  { pill: string; dot: string; label: string; Icon: typeof HiOutlineCheckCircle }
> = {
  live: {
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-400/40",
    dot: "bg-emerald-400",
    label: "Live",
    Icon: HiOutlineCheckCircle,
  },
  beta: {
    pill: "bg-amber-500/10 text-amber-300 border-amber-400/40",
    dot: "bg-amber-400",
    label: "Beta",
    Icon: HiOutlineSparkles,
  },
  archived: {
    pill: "bg-slate-500/10 text-slate-300 border-slate-400/40",
    dot: "bg-slate-400",
    label: "Archived",
    Icon: HiOutlineClock,
  },
};

interface ProjectListCardProps {
  project: Project;
  highlightQuery?: string;
}

/**
 * Horizontal list-view card for the `/archive` index. Cover on the left
 * (4:3), info on the right with status · year · category · tagline,
 * service tags, and a "Read case study" CTA. Search matches in the
 * title are highlighted.
 */
export function ProjectListCard({ project, highlightQuery }: ProjectListCardProps) {
  const status = STATUS_STYLES[project.status];
  const StatusIcon = status.Icon;
  const q = highlightQuery?.trim() ?? "";
  const cover = project.images?.[0] ?? project.image;
  const services = (project.services ?? []).slice(0, 3);

  return (
    <Link
      href={`/archive/${project.id}`}
      className="project-list-card group"
      aria-label={project.title}
    >
      <div className="project-list-card-cover" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" className="project-list-card-cover-img" />
      </div>
      <div className="project-list-card-body">
        <div className="project-list-card-meta">
          <span className={`project-list-card-status ${status.pill}`}>
            <StatusIcon className="text-xs" />
            {status.label}
          </span>
          <span className="project-list-card-dot" aria-hidden>
            ·
          </span>
          <span>{project.year}</span>
          <span className="project-list-card-dot" aria-hidden>
            ·
          </span>
          <span>{project.category}</span>
          {project.client ? (
            <>
              <span className="project-list-card-dot" aria-hidden>
                ·
              </span>
              <span>{project.client}</span>
            </>
          ) : null}
        </div>
        <h3 className="project-list-card-title">
          {q ? <Highlight text={project.title} query={q} /> : project.title}
        </h3>
        <p className="project-list-card-tagline">
          {q ? <Highlight text={project.tagline} query={q} /> : project.tagline}
        </p>
        <div className="project-list-card-foot">
          {services.length > 0 ? (
            <ul className="project-list-card-services">
              {services.map((s) => (
                <li
                  key={s}
                  className="project-list-card-service"
                >
                  {q ? <Highlight text={s} query={q} /> : s}
                </li>
              ))}
              {(project.services ?? []).length > 3 ? (
                <li className="project-list-card-service project-list-card-service--muted">
                  +{(project.services ?? []).length - 3}
                </li>
              ) : null}
            </ul>
          ) : (
            <span />
          )}
          <span className="project-list-card-cta">
            Read case study <HiOutlineArrowUpRight className="text-base" />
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
          <mark key={i} className="project-list-card-mark">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
