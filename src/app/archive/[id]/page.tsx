import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiOutlineArrowLeft } from "react-icons/hi2";
import { getProjectById, getWork } from "@/lib/data";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { ProjectHeader } from "@/components/sections/ProjectHeader";
import { ProjectInfoBar } from "@/components/sections/ProjectMeta";
import { ProjectStory } from "@/components/sections/ProjectStory";
import { ProjectFeatures } from "@/components/sections/ProjectFeatures";
import { ProjectTechStack } from "@/components/sections/ProjectTechStack";
import { ProjectRoadmap } from "@/components/sections/ProjectRoadmap";
import { ProjectChallenges } from "@/components/sections/ProjectChallenges";
import { ProjectLinks } from "@/components/sections/ProjectLinks";
import { RelatedProjects } from "@/components/sections/RelatedProjects";
import { PageBrand } from "@/components/PageBrand";
import PageFrame from "@/components/PageFrame";
import "../archive.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} - Case study`,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: "article",
      images: project.images?.[0]
        ? [{ url: project.images[0] }]
        : project.image
          ? [{ url: project.image }]
          : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [project, work] = await Promise.all([
    getProjectById(id),
    getWork(),
  ]);
  if (!project) notFound();

  const allProjects = work.projects;
  const galleryImages = (project.images ?? []).length
    ? project.images
    : project.image
      ? [project.image]
      : [];

  return (
    <main className="project-page">
      <PageBrand />
      <PageFrame width={1180}>
        <div className="project-shell">
          <Link href="/archive" className="project-back">
            <HiOutlineArrowLeft className="text-base" />
            <span>All projects</span>
          </Link>

          <div className="project-stage">
            {galleryImages.length > 0 ? (
              <ProjectGallery images={galleryImages} title={project.title} />
            ) : null}
            <div className="project-header">
              <ProjectHeader project={project} />
            </div>
          </div>

          <div className="project-stage-body">
            <ProjectInfoBar project={project} />
            <ProjectStory text={project.description} />
            <ProjectFeatures features={project.features ?? []} />
            <ProjectTechStack items={project.techStack} />
            <ProjectChallenges items={project.challenges ?? []} />
            <ProjectRoadmap items={project.futureUpgrades ?? []} />
            <ProjectLinks links={project.links} />
          </div>

          {allProjects.length > 0 ? (
            <RelatedProjects currentId={project.id} projects={allProjects} />
          ) : null}
        </div>
      </PageFrame>
    </main>
  );
}
