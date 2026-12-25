"use client";

import type { CSSProperties, ReactNode } from "react";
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
 * row of cells (Client · Role · Year · Services) that adapts its column
 * count to the fields actually present so no empty grid track is exposed.
 */
export function ProjectInfoBar({ project }: ProjectInfoBarProps) {
  const services = (project.services ?? []).filter(Boolean);
  const cells: { key: string; label: ReactNode; value: ReactNode; services?: boolean }[] = [];

  if (project.client) {
    cells.push({
      key: "client",
      label: (
        <>
          <HiOutlineBuildingOffice2 className="text-sm" /> Client
        </>
      ),
      value: project.client,
    });
  }
  if (project.role) {
    cells.push({
      key: "role",
      label: (
        <>
          <HiOutlineUserCircle className="text-sm" /> Role
        </>
      ),
      value: project.role,
    });
  }
  if (project.year) {
    cells.push({
      key: "year",
      label: (
        <>
          <HiOutlineCalendarDays className="text-sm" /> Year
        </>
      ),
      value: project.year,
    });
  }
  if (services.length > 0) {
    cells.push({
      key: "services",
      services: true,
      label: (
        <>
          <HiOutlineSparkles className="text-sm" /> Services
        </>
      ),
      value: services.map((s) => (
        <span key={s} className="project-info-pill">
          {s}
        </span>
      )),
    });
  }

  if (cells.length === 0) return null;

  return (
    <dl
      className="project-info"
      style={{ "--project-info-cols": cells.length } as CSSProperties}
    >
      {cells.map((cell) => (
        <div key={cell.key} className="project-info-cell">
          <dt className="project-info-label">{cell.label}</dt>
          <dd
            className={
              cell.services
                ? "project-info-value project-info-services"
                : "project-info-value"
            }
          >
            {cell.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
