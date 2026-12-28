import type { ReactNode } from "react";

type PillShape = "capsule" | "square";

interface SectionHeaderProps {
  pill?: string;
  children: ReactNode;
  className?: string;
  /** Optional action buttons / links rendered on the right side of the
   *  bottom row (e.g. a "View all" link). Kept narrow so it doesn't compete
   *  with the heading. */
  actions?: ReactNode;
  /** Max width of the inner content blocks (pill + heading row). Defaults
   *  to 1024px to match the home page's section content width. Pass 1180
   *  to align with the wider /blogs and /archive shells. */
  maxWidth?: number;
  /** Pill shape. `"capsule"` (default) keeps the home-page look; `"square"`
   *  is used on /blogs and /archive to match the squarified design system
   *  (rounded-md, 6px). */
  pillShape?: PillShape;
}

export default function SectionHeader({
  pill,
  children,
  className = "",
  actions,
  maxWidth = 1024,
  pillShape = "capsule",
}: SectionHeaderProps) {
  const pillRadius = pillShape === "square" ? "rounded-md" : "rounded-full";
  return (
    <div className={`mb-6 sm:mb-8 lg:mb-10 ${className}`}>
      {pill && (
        <div
          className="mx-auto px-10 sm:px-12 md:px-14"
          style={{ maxWidth: `${maxWidth}px` }}
        >
          <div className="mb-4">
            <span
              className={`inline-block px-3 py-1.5 ${pillRadius} border text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-on-surface-variant)] font-body`}
              style={{ borderColor: "var(--frame-line)" }}
            >
              {pill}
            </span>
          </div>
        </div>
      )}

      <hr
        className="border-0 border-t mb-5"
        style={{
          borderColor: "var(--hr-line-custom, var(--lab-grid-line))",
          borderTopWidth: "var(--hr-line-width, 1px)",
          opacity: "var(--hr-line-opacity, 1)",
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
        }}
      />

      <div
        className="mx-auto px-10 sm:px-12 md:px-14"
        style={{ maxWidth: `${maxWidth}px` }}
      >
        <div className="mb-5 sm:mb-6 flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">{children}</div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      </div>

      <hr
        className="border-0 border-t"
        style={{
          borderColor: "var(--hr-line-custom, var(--lab-grid-line))",
          borderTopWidth: "var(--hr-line-width, 1px)",
          opacity: "var(--hr-line-opacity, 1)",
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
        }}
      />
    </div>
  );
}
