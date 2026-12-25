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
  featured: "md:col-span-1 lg:col-span-8 lg:row-span-2",
  medium: "md:col-span-1 lg:col-span-4 lg:row-span-2",
  small: "md:col-span-1 lg:col-span-6 lg:row-span-1",
};

const STATUS_STYLES: Record<
  ProjectStatus,
  { dot: string; pill: string; label: string }
> = {
  live: {
    dot: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
    pill: "bg-emerald-950/75 text-emerald-300 border-emerald-400/40",
    label: "LIVE",
  },
  beta: {
    dot: "bg-amber-400 shadow-[0_0_10px_#fbbf24]",
    pill: "bg-amber-950/75 text-amber-300 border-amber-400/40",
    label: "BETA",
  },
  archived: {
    dot: "bg-slate-400",
    pill: "bg-slate-900/75 text-slate-300 border-slate-400/40",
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
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`work-section py-8 sm:py-12 lg:py-16 relative overflow-hidden ${
        isVisible ? "is-visible" : ""
      }`}
      id="work"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] lg:w-[1300px] h-[500px] bg-[var(--color-primary)]/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <SectionHeader pill={data.pill}>
        <h2 className="work-headline text-2xl sm:text-3xl lg:text-5xl">
          {data.heading}
          <br />
          <span className="work-headline-accent">{data.headingAccent}</span>
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 auto-rows-[270px] md:auto-rows-[260px] lg:auto-rows-[220px]">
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
      }
    >
      <div className="card-inner">
        <div className="card-bg">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="card-image object-top"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="card-bg-overlay" />
        </div>

        <div className="card-top">
          <span className="card-number px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-md">
            {project.number}
          </span>
          <div className="card-meta">
            <span className={`status-pill ${status.pill}`}>
              <span className={`status-dot ${status.dot}`} />
              {status.label}
            </span>
          </div>
        </div>

        <div className="card-content">
          <div className="space-y-1.5">
            <h3
              className={`card-title font-headline font-bold tracking-tight ${
                isLarge
                  ? "text-2xl sm:text-3xl lg:text-[2.1rem]"
                  : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="card-tagline text-xs sm:text-sm text-[var(--color-on-surface)]/85 line-clamp-2">
              {project.tagline}
            </p>
          </div>

          <div className="card-bottom">
            <div className="card-tech">
              {project.techStack.slice(0, 4).map((tech) => (
                <TechIcon key={tech.name} iconName={tech.icon} title={tech.name} />
              ))}
            </div>
            <div className="card-actions">
              {project.links
                .filter((link, i, all) => all.findIndex((l) => l.type === link.type) === i)
                .map((link) => (
                <span
                  key={link.type}
                  className="card-action"
                  title={link.type === "live" ? "Live Demo" : "GitHub"}
                >
                  {link.type === "live" ? (
                    <FiArrowUpRight className="text-sm" />
                  ) : (
                    <FiGithub className="text-sm" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function TechIcon({ iconName, title }: { iconName: string; title: string }) {
  const Icon = useMemo(() => getIcon(iconName), [iconName]);
  if (!Icon) return null;
  return (
    <span className="card-tech-item" title={title} aria-label={title}>
      <Icon className="text-[13px]" />
    </span>
  );
}

function ArchiveCTA({ archive }: { archive: WorkData["archive"] }) {
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="mt-4 sm:mt-5">
      <Link
        href={archive.href}
        onMouseMove={handleMouseMove}
        className="work-archive-card group"
        style={
          {
            ["--mouse-x" as string]: `${mouse.x}%`,
            ["--mouse-y" as string]: `${mouse.y}%`,
          } as React.CSSProperties
        }
      >
        <div className="work-archive-inner">
          <div className="work-archive-left">
            <span className="work-archive-counter">{archive.counter}</span>
            <div className="work-archive-text">
              <div className="work-archive-title">{archive.title}</div>
              <div className="work-archive-desc">{archive.description}</div>
            </div>
          </div>
          <span className="work-archive-btn">
            <span>{archive.cta}</span>
            <FiArrowUpRight className="work-archive-arrow text-base" />
          </span>
        </div>
      </Link>
    </div>
  );
}
