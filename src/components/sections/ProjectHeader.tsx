"use client";

import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Project, ProjectStatus } from "@/types";

const STATUS_STYLES: Record<
  ProjectStatus,
  { dot: string; pill: string; label: string }
> = {
  live: {
    dot: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-400/40",
    label: "Live",
  },
  beta: {
    dot: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
    pill: "bg-amber-500/10 text-amber-300 border-amber-400/40",
    label: "Beta",
  },
  archived: {
    dot: "bg-slate-400",
    pill: "bg-slate-500/10 text-slate-300 border-slate-400/40",
    label: "Archived",
  },
};

interface ProjectHeaderProps {
  project: Project;
}

/**
 * The project title block, rendered immediately below the gallery.
 * Combines the eyebrow row (number · year · category · status pill ·
 * GitHub + Live link buttons) with a massive headline, the tagline in
 * primary color, and the short description. Acts as the visual anchor
 * of the case study.
 */
export function ProjectHeader({ project }: ProjectHeaderProps) {
  const status = STATUS_STYLES[project.status];
  const codeLinks = (project.links ?? []).filter((l) => l.type === "code" && l.url);
  const liveLinks = (project.links ?? []).filter((l) => l.type === "live" && l.url);
  const showLinks = codeLinks.length > 0 || liveLinks.length > 0;
  return (
    <header className="project-header">
      <div className="project-header-eyebrow">
        <span className="project-header-number">{project.number}</span>
        <span className="project-header-meta">
          <span className="project-header-year">{project.year}</span>
          <span className="project-header-dot" aria-hidden>
            ·
          </span>
          <span className="project-header-category">{project.category}</span>
        </span>
        <span className={`project-header-status ${status.pill}`}>
          <span className={`project-header-status-dot ${status.dot}`} />
          {status.label}
        </span>
        {showLinks ? (
          <div className="project-header-links">
            {codeLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="project-header-link"
                aria-label={`${project.title} - ${link.label ?? "Source"} on GitHub`}
                title={`${link.label ?? "Source"} on GitHub`}
              >
                <FiGithub className="text-base" />
                <span>{link.label ?? "Source"}</span>
              </a>
            ))}
            {liveLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="project-header-link project-header-link--primary"
                aria-label={`${project.title} - ${link.label ?? "View live demo"}`}
                title={link.label ?? "View live demo"}
              >
                <span>{link.label ?? "Live"}</span>
                <FiArrowUpRight className="text-base" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
      <h1 className="project-header-title">{project.title}</h1>
      <p className="project-header-tagline">{project.tagline}</p>
      {project.description ? (
        <p className="project-header-description">{project.description}</p>
      ) : null}
    </header>
  );
}
