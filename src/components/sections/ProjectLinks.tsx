import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SectionEyebrow } from "@/components/sections/SectionEyebrow";
import type { ProjectLink } from "@/types";

interface ProjectLinksProps {
  links: ProjectLink[];
}

/**
 * "Project links" section. Renders the project's live demo + source-code
 * buttons. Live gets the primary gradient pill; source gets the ghost
 * outline.
 */
export function ProjectLinks({ links }: ProjectLinksProps) {
  if (!links || links.length === 0) return null;
  const live = links.find((l) => l.type === "live");
  const code = links.find((l) => l.type === "code");

  return (
    <section className="project-links" aria-label="Project links">
      <SectionEyebrow index="05" label="Project links" />
      <div className="project-links-row">
        {live ? (
          <a
            href={live.url || "#"}
            target={live.url ? "_blank" : undefined}
            rel={live.url ? "noreferrer" : undefined}
            className="project-link project-link--primary"
          >
            View live <FiArrowUpRight className="text-base" />
          </a>
        ) : null}
        {code ? (
          <a
            href={code.url || "#"}
            target={code.url ? "_blank" : undefined}
            rel={code.url ? "noreferrer" : undefined}
            className="project-link"
          >
            <FiGithub className="text-base" /> Source
          </a>
        ) : null}
      </div>
    </section>
  );
}
