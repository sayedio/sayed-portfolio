import { SectionEyebrow } from "@/components/sections/SectionEyebrow";

interface ProjectRoadmapProps {
  items: string[];
}

/**
 * "What's Next" section. A vertical list of planned upgrades, each marked
 * with a small dot-and-line indicator. Designed to feel like a roadmap
 * the team can cross off.
 */
export function ProjectRoadmap({ items }: ProjectRoadmapProps) {
  if (!items || items.length === 0) return null;
  return (
    <section className="project-roadmap" aria-label="What's next">
      <SectionEyebrow
        index="05"
        label="What's next"
        hint="planned upgrades"
      />
      <ol className="project-roadmap-list">
        {items.map((item, i) => (
          <li key={i} className="project-roadmap-item">
            <span className="project-roadmap-marker" aria-hidden>
              <span className="project-roadmap-dot" />
            </span>
            <span className="project-roadmap-text">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
