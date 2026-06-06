import { getIcon } from "@/lib/icon-registry";
import { SectionEyebrow } from "@/components/sections/SectionEyebrow";
import {
  HiOutlineSparkles,
} from "react-icons/hi2";
import type { ProjectFeature } from "@/types";

interface ProjectFeaturesProps {
  features: ProjectFeature[];
}

/**
 * "Key Features" section. A responsive grid of feature cards, each with
 * a small icon, a bold title, and a one-line description. Falls back to
 * a generic sparkle icon if a feature doesn't specify one.
 */
export function ProjectFeatures({ features }: ProjectFeaturesProps) {
  if (!features || features.length === 0) return null;
  return (
    <section className="project-features" aria-label="Key features">
      <SectionEyebrow index="02" label="Key features" />
      <ul className="project-features-grid">
        {features.map((f, i) => {
          const Icon = getIcon(f.icon) ?? HiOutlineSparkles;
          return (
            <li key={`${f.title}-${i}`} className="project-feature-card">
              <span className="project-feature-icon" aria-hidden>
                <Icon />
              </span>
              <div className="project-feature-body">
                <h3 className="project-feature-title">{f.title}</h3>
                <p className="project-feature-text">{f.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
