"use client";

import {
  HiOutlineUserCircle,
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineSparkles,
} from "react-icons/hi2";
import type { Project } from "@/types";

interface ProjectInfoBarProps {
  project: Project;
}

/**
 * Quick-glance metadata strip for a case study. Renders as a horizontal
 * row of cells (Client · Role · Year · Services · Status) with monospace
 * values — a common premium-UI pattern (Vercel / Linear / Stripe case
 * studies). Sits between the project header and the story content.
 */
export function ProjectInfoBar({ project }: ProjectInfoBarProps) {
  const services = (project.services ?? []).filter(Boolean);
  return (
    <dl className="project-info">
      {project.client ? (
        <div className="project-info-cell">
          <dt className="project-info-label">
            <HiOutlineBuildingOffice2 className="text-sm" /> Client
          </dt>
          <dd className="project-info-value">{project.client}</dd>
        </div>
      ) : null}
      {project.role ? (
        <div className="project-info-cell">
          <dt className="project-info-label">
            <HiOutlineUserCircle className="text-sm" /> Role
          </dt>
          <dd className="project-info-value">{project.role}</dd>
        </div>
      ) : null}
      <div className="project-info-cell">
        <dt className="project-info-label">
          <HiOutlineCalendarDays className="text-sm" /> Year
        </dt>
        <dd className="project-info-value">{project.year}</dd>
      </div>
      {services.length > 0 ? (
        <div className="project-info-cell project-info-cell--wide">
          <dt className="project-info-label">
            <HiOutlineSparkles className="text-sm" /> Services
          </dt>
          <dd className="project-info-value project-info-services">
            {services.map((s) => (
              <span key={s} className="project-info-pill">
                {s}
              </span>
            ))}
          </dd>
        </div>
      ) : null}
    </dl>
  );
}
