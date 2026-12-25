import { SectionEyebrow } from "@/components/sections/SectionEyebrow";

interface ProjectChallengesProps {
  items: string[];
}

export function ProjectChallenges({ items }: ProjectChallengesProps) {
  if (!items || items.length === 0) return null;
  return (
    <section className="project-roadmap" aria-label="Challenges faced">
      <SectionEyebrow
        index="04"
        label="Challenges faced"
        hint="problems & solutions"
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
