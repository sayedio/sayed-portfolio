import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SectionEyebrow } from "@/components/sections/SectionEyebrow";
import type { ProjectLink } from "@/types";

interface ProjectLinksProps {
  links: ProjectLink[];
}

/**
 * "Project links" section. Renders every live link as a primary gradient
 * pill and every source link as a ghost outline, live links first.
 */
export function ProjectLinks({ links }: ProjectLinksProps) {
  const usable = (links ?? []).filter((l) => l.url);
  if (usable.length === 0) return null;
  const ordered = [
    ...usable.filter((l) => l.type === "live"),
    ...usable.filter((l) => l.type === "code"),
  ];

  return (
    <section className="project-links" aria-label="Project links">
      <SectionEyebrow index="06" label="Project links" />
      <div className="project-links-row">
        {ordered.map((link) =>
          link.type === "live" ? (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="project-link project-link--primary"
            >
              {link.label ? `View ${link.label}` : "View live"}{" "}
              <FiArrowUpRight className="text-base" />
            </a>
          ) : (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <FiGithub className="text-base" />{" "}
              {link.label ? `${link.label} source` : "Source"}
            </a>
          ),
        )}
      </div>
    </section>
  );
}
