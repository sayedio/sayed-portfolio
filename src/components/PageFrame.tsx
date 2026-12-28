import type { ReactNode } from "react";

/**
 * PageFrame
 * Reusable decorative frame used by the home page and secondary routes.
 * Vertical rail lines and diagonal hatch patterns read `--frame-line-custom`
 * (falling back to theme `--frame-line`), `--frame-line-opacity`, and
 * `--frame-line-width` so color, opacity, and width can be controlled live.
 */
export default function PageFrame({
  children,
  width = 1024,
}: {
  children: ReactNode;
  width?: number;
}) {
  const lineColor = "var(--frame-line-custom, var(--frame-line))";
  const lineOpacity = "var(--frame-line-opacity, 0.7)";
  const lineWidth = "var(--frame-line-width, 1px)";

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
          className="absolute left-0 top-0 bottom-0"
          style={{ width: lineWidth, background: lineColor, opacity: lineOpacity }}
        />
        <div
          className="absolute left-px top-0 bottom-0"
          style={{
            width: "calc(var(--frame-rail, 40px) - 1px)",
            backgroundImage: `repeating-linear-gradient(45deg, transparent 0px, transparent 10px, ${lineColor} 10px, ${lineColor} calc(10px + ${lineWidth}))`,
            opacity: lineOpacity,
          }}
        />
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "var(--frame-rail, 40px)",
            width: lineWidth,
            background: lineColor,
            opacity: lineOpacity,
          }}
        />

        <div
          className="absolute top-0 bottom-0"
          style={{
            right: "var(--frame-rail, 40px)",
            width: lineWidth,
            background: lineColor,
            opacity: lineOpacity,
          }}
        />
        <div
          className="absolute right-px top-0 bottom-0"
          style={{
            width: "calc(var(--frame-rail, 40px) - 1px)",
            backgroundImage: `repeating-linear-gradient(-45deg, transparent 0px, transparent 10px, ${lineColor} 10px, ${lineColor} calc(10px + ${lineWidth}))`,
            opacity: lineOpacity,
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0"
          style={{ width: lineWidth, background: lineColor, opacity: lineOpacity }}
        />
      </div>
      {children}
    </div>
  );
}
