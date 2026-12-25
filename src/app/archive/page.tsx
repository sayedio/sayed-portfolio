import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlineArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";
import { getWork } from "@/lib/data";
import { ProjectIndex } from "@/components/sections/ProjectIndex";
import { PageBrand } from "@/components/PageBrand";
import PageFrame from "@/components/PageFrame";
import "./archive.css";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Case studies, side projects, prototypes, and weekend builds since 2020.",
};

export default async function ArchivePage() {
  const work = await getWork();
  const projects = [...work.projects].sort((a, b) => a.order - b.order);
  const liveCount = projects.filter((p) => p.status === "live").length;
  const betaCount = projects.filter((p) => p.status === "beta").length;

  return (
    <main className="archive-page">
      <PageBrand />
      <PageFrame width={1180}>
        <div className="archive-shell">
          <div className="archive-topbar">
            <Link href="/" className="archive-back">
              <HiOutlineArrowLeft className="text-base" />
              <span>Back home</span>
            </Link>
            <Link href="/blogs" className="archive-switch-link">
              <span>Read Blogs</span>
              <HiOutlineArrowUpRight className="text-sm" />
            </Link>
          </div>

          <div className="archive-hero">
            <div className="archive-hero-copy">
              <span className="archive-eyebrow">{work.archive.counter}</span>
              <h1 className="archive-title">{work.heading}</h1>
              <p className="archive-lede">
                {projects.length}{" "}
                {projects.length === 1 ? "project" : "projects"}
                {liveCount > 0 ? ` · ${liveCount} live` : ""}
                {betaCount > 0 ? ` · ${betaCount} in beta` : ""} - the full
                archive of side projects, prototypes, and weekend builds.
              </p>
            </div>

            <div className="archive-hero-stats" aria-label="Archive overview">
              <div className="archive-hero-stat">
                <span className="archive-hero-stat-lbl">Projects</span>
                <span className="archive-hero-stat-val">Shipped</span>
                <span className="archive-hero-stat-num" aria-hidden="true">
                  {String(projects.length).padStart(2, "0")}
                </span>
              </div>
              <div className="archive-hero-stat">
                <span className="archive-hero-stat-lbl">Live</span>
                <span className="archive-hero-stat-val">
                  <span className="archive-live-dot" aria-hidden="true" />
                  Active
                </span>
                <span className="archive-hero-stat-num" aria-hidden="true">
                  {String(liveCount).padStart(2, "0")}
                </span>
              </div>
              <div className="archive-hero-stat">
                <span className="archive-hero-stat-lbl">In Beta</span>
                <span className="archive-hero-stat-val">Building</span>
                <span className="archive-hero-stat-num" aria-hidden="true">
                  {String(betaCount).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <ProjectIndex projects={projects} />
        </div>
      </PageFrame>
    </main>
  );
}
