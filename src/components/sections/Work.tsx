"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import SectionHeader from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icon-registry";
import type { Project, ProjectSize, ProjectStatus, WorkData } from "@/types";
import "./Work.css";

const SIZE_CLASSES: Record<ProjectSize, string> = {
  featured: "md:col-span-2 lg:col-span-8 lg:row-span-2",
  medium: "md:col-span-1 lg:col-span-4 lg:row-span-2",
  small: "md:col-span-1 lg:col-span-6 lg:row-span-1",
};

const STATUS_STYLES: Record<
  ProjectStatus,
  { dot: string; pill: string; label: string }
> = {
  live: {
    dot: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
    pill: "bg-emerald-500/10 text-emerald-300 border-emerald-400/40",
    label: "LIVE",
  },
  beta: {
    dot: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
    pill: "bg-amber-500/10 text-amber-300 border-amber-400/40",
    label: "BETA",
  },
  archived: {
    dot: "bg-slate-400",
    pill: "bg-slate-500/10 text-slate-300 border-slate-400/40",
    label: "ARCHIVED",
  },
};

const FEATURED_LIMIT = 4;

export default function Work({ data }: { data: WorkData }) {
  const featured = useMemo(
    () =>
      [...data.projects]
        .filter((p) => p.featured)
        .sort((a, b) => a.order - b.order)
        .slice(0, FEATURED_LIMIT),
    [data.projects],
  );

  return <WorkBody data={data} featured={featured} />;
}

function WorkBody({
  data,
  featured,
}: {
  data: WorkData;
  featured: Project[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`work-section py-8 sm:py-12 lg:py-16 relative overflow-hidden ${
        isVisible ? "is-visible" : ""
      }`}
      id="work">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] lg:w-[1300px] h-[500px] bg-[var(--color-primary)]/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <SectionHeader pill={data.pill}>
        <h2 className="work-headline text-2xl sm:text-3xl lg:text-5xl">
          {data.heading}
          <br />
          <span className="work-headline-accent">{data.headingAccent}</span>
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 auto-rows-[240px] sm:auto-rows-[260px] lg:auto-rows-[260px]">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <ArchiveCTA archive={data.archive} />
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const status = STATUS_STYLES[project.status];
  const isLarge = project.size === "featured" || project.size === "medium";

  return (
    <Link
      ref={cardRef}
      href={`/archive/${project.id}`}
      onMouseMove={handleMouseMove}
      className={`group project-card ${SIZE_CLASSES[project.size]}`}
      style={
        {
          ["--mouse-x" as string]: `${mouse.x}%`,
          ["--mouse-y" as string]: `${mouse.y}%`,
        } as React.CSSProperties
      }>
      <div className="card-inner">
        <div className="card-bg">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="card-image"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="card-bg-overlay" />
        </div>

        <div className="card-top">
          <span className="card-number">{project.number}</span>
          <div className="card-meta">
            <span className="card-year">
              {project.year} · {project.category}
            </span>
            <span className={`status-pill ${status.pill}`}>
              <span className={`status-dot ${status.dot}`} />
              {status.label}
            </span>
          </div>
        </div>

        <div className="card-content">
          <div>
            <h3
              className={`card-title font-headline font-bold tracking-tight ${
                isLarge
                  ? "text-3xl sm:text-4xl lg:text-5xl"
                  : "text-2xl sm:text-3xl"
              }`}>
              {project.title}
            </h3>
            <p
              className={`card-tagline font-body text-[var(--color-on-surface-variant)] ${
                isLarge ? "text-sm sm:text-base" : "text-xs sm:text-sm"
              } mt-2`}>
              {project.tagline}
            </p>
            {isLarge && (
              <p className="card-description font-body text-sm text-[var(--color-on-surface-variant)] mt-4 max-w-md leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="card-bottom">
            {project.techStack.length > 0 && (
              <div className="card-tech">
                {project.techStack.map(({ icon: iconName, name }, i) => {
                  const Icon = getIcon(iconName);
                  if (!Icon) return null;
                  return (
                    <div
                      key={`${name}-${i}`}
                      className="card-tech-item"
                      title={name}>
                      <Icon className="text-sm" />
                    </div>
                  );
                })}
              </div>
            )}
            <div className="card-actions">
              {project.links.map((link, i) => (
                <span
                  key={`${link.type}-${i}`}
                  className="card-action"
                  aria-label={
                    link.type === "live" ? "View live" : "Source code"
                  }>
                  {link.type === "live" ? <FiArrowUpRight /> : <FiGithub />}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function ArchiveCTA({
  archive,
}: {
  archive: WorkData["archive"];
}) {
  return (
    <div
      className="mt-4 sm:mt-5 lg:mt-6"
      style={
        {
          ["--mouse-x" as string]: "50%",
          ["--mouse-y" as string]: "50%",
        } as React.CSSProperties
      }>
      <Link
        href={archive.href}
        className="archive-cta"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--mouse-x",
            `${((e.clientX - rect.left) / rect.width) * 100}%`,
          );
          e.currentTarget.style.setProperty(
            "--mouse-y",
            `${((e.clientY - rect.top) / rect.height) * 100}%`,
          );
        }}>
        <div className="archive-cta-inner">
          <span className="archive-counter">{archive.counter}</span>
          <div>
            <div className="font-headline text-lg sm:text-xl font-bold text-[var(--color-on-surface)]">
              {archive.title}
            </div>
            <div className="font-body text-xs sm:text-sm text-[var(--color-on-surface-variant)]">
              {archive.description}
            </div>
          </div>
        </div>
        <span className="archive-cta-label">
          {archive.cta}
          <FiArrowUpRight className="text-lg" />
        </span>
      </Link>
    </div>
  );
}
