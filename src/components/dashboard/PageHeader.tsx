"use client";

import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <div className="dash-section-header" style={{ marginBottom: 12 }}>
      <div>
        {eyebrow ? (
          <div
            style={{
              fontSize: 10.5,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-on-surface-variant)",
              marginBottom: 4,
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk)",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          {title}
        </h2>
        {description ? (
          <p
            style={{
              fontSize: 13,
              color: "var(--color-on-surface-variant)",
              margin: "4px 0 0",
              maxWidth: "70ch",
            }}
          >
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="dash-section-actions">{actions}</div> : null}
    </div>
  );
}
