import { getIcon } from "@/lib/icon-registry";
import { SectionEyebrow } from "@/components/sections/SectionEyebrow";
import type { ProjectTech } from "@/types";

interface ProjectTechStackProps {
  items: ProjectTech[];
}

/**
 * "Tech Stack" section. A wrap-friendly list of icon + name chips.
 * Rendered with a slight outline so the stack reads as a single block.
 */
export function ProjectTechStack({ items }: ProjectTechStackProps) {
  if (!items || items.length === 0) return null;
  return (
    <section className="project-techstack" aria-label="Tech stack">
      <SectionEyebrow index="03" label="Tech stack" />
      <ul className="project-techstack-list">
        {items.map(({ icon, name }) => {
          const Icon = getIcon(icon);
          return (
            <li
              key={`${name}-${icon ?? ""}`}
              className="project-techstack-item"
            >
              {Icon ? <Icon className="text-base" aria-hidden /> : null}
              <span>{name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
