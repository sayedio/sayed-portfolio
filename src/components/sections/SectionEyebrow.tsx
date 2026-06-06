import type { ReactNode } from "react";

interface SectionEyebrowProps {
  /** Uppercase tracking label (e.g. "The Story", "Key Features"). */
  label: string;
  /** Optional index, e.g. "02". Renders as a mono number before the label. */
  index?: string;
  /** Optional supporting text rendered to the right. */
  hint?: ReactNode;
}

/**
 * Small, premium section header used throughout the case-study page.
 * Combines a mono index, a letter-spaced uppercase label, and a hairline
 * divider — Vercel/Linear-style.
 */
export function SectionEyebrow({ label, index, hint }: SectionEyebrowProps) {
  return (
    <div className="project-section-eyebrow">
      <span className="project-section-eyebrow-bar" aria-hidden />
      {index ? (
        <span className="project-section-eyebrow-index">{index}</span>
      ) : null}
      <span className="project-section-eyebrow-label">{label}</span>
      {hint ? (
        <span className="project-section-eyebrow-hint">{hint}</span>
      ) : null}
    </div>
  );
}
