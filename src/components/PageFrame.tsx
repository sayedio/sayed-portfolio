import type { ReactNode } from "react";

/**
 * PageFrame
 * Reusable decorative frame used by the home page and the secondary
 * index/detail pages (/blogs, /archive, /blogs/[id], /archive/[id]).
 *
 * Renders the same vertical lines + diagonal-pattern "rail" that the
 * home page uses around its Journey/Work/TechStack/Lab/Contact
 * sections, so every page reads as part of the same website.
 *
 * - `width` controls where the decorative borders sit. The home page
 *   uses 1024px (matches the section content width). The blogs and
 *   archive pages use 1180px (matches their wider shell). The
 *   decorative rail on each side is always `--frame-rail` wide
 *   (20px on mobile, 40px on md+), regardless of the frame width.
 * - The frame's own background uses `var(--frame-bg)` so it stays
 *   theme-aware (dark `#030712`, light `#f5f5f7`).
 * - Children render in normal flow on top of the frame. No special
 *   positioning required.
 */
export default function PageFrame({
  children,
  width = 1024,
}: {
  children: ReactNode;
  width?: number;
}) {
  return (
    <div
      className="journey-lab-frame relative"
      style={{ background: "var(--frame-bg)" }}
    >
      <div
        className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 pointer-events-none z-10"
        style={{ width: `min(100%, ${width}px)` }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: "var(--frame-line)" }}
        />
        <div
          className="absolute left-px top-0 bottom-0"
          style={{
            width: "calc(var(--frame-rail, 40px) - 1px)",
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M-1 -1L17 17' stroke='%231A1E28' stroke-width='1' shape-rendering='crispEdges' fill='none'/%3E%3C/svg%3E\")",
            backgroundSize: "16px 16px",
            backgroundRepeat: "repeat",
            opacity: 0.6,
          }}
        />
        <div
          className="absolute top-0 bottom-0 w-px"
          style={{
            left: "var(--frame-rail, 40px)",
            background: "var(--frame-line)",
          }}
        />

        <div
          className="absolute top-0 bottom-0 w-px"
          style={{
            right: "var(--frame-rail, 40px)",
            background: "var(--frame-line)",
          }}
        />
        <div
          className="absolute right-px top-0 bottom-0"
          style={{
            width: "calc(var(--frame-rail, 40px) - 1px)",
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M17 -1L-1 17' stroke='%231A1E28' stroke-width='1' shape-rendering='crispEdges' fill='none'/%3E%3C/svg%3E\")",
            backgroundSize: "16px 16px",
            backgroundRepeat: "repeat",
            opacity: 0.6,
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-px"
          style={{ background: "var(--frame-line)" }}
        />
      </div>
      {children}
    </div>
  );
}
