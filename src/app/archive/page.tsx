import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi2";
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
          <Link href="/" className="archive-back">
            <HiOutlineArrowLeft className="text-base" />
            <span>Back home</span>
          </Link>

          <div className="archive-hero">
            <span className="archive-eyebrow">{work.archive.counter}</span>
            <h1 className="archive-title">{work.heading}</h1>
            <p className="archive-lede">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
              {liveCount > 0 ? ` · ${liveCount} live` : ""}
              {betaCount > 0 ? ` · ${betaCount} in beta` : ""} — the full
              archive of side projects, prototypes, and weekend builds.
            </p>
          </div>

          <ProjectIndex projects={projects} />
        </div>
      </PageFrame>
    </main>
  );
}
