import { SectionEyebrow } from "@/components/sections/SectionEyebrow";

interface ProjectStoryProps {
  /** The project's long description. Supports \n\n paragraph breaks. */
  text: string;
}

/**
 * "The Story" section. Splits the description on blank lines so a single
 * JSON string can carry multiple paragraphs; falls back to a single
 * paragraph if no breaks are present. Renders with premium prose
 * typography (large size, generous line-height, ~70ch measure).
 */
export function ProjectStory({ text }: ProjectStoryProps) {
  if (!text || text.trim().length === 0) return null;
  const paragraphs = text
    .split(/\n{2,}/g)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="project-story" aria-label="The story">
      <SectionEyebrow index="01" label="The story" />
      <div className="project-story-body">
        {paragraphs.map((p, i) => (
          <p key={i} className="project-story-p">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
