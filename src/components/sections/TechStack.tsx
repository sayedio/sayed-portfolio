"use client";

 
// The icon registry in this file is a module-level Map. The looked-up
// component reference is stable across renders, but the React 19
// static-components rule cannot statically verify this and therefore flags
// any function that returns a component during render. The pattern below is
// the established convention for icon libraries.

import { useMemo } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icon-registry";
import { getTechStack } from "@/lib/data";
import type { Technology } from "@/types";
import "./TechStack.css";

export default function TechStack() {
  const data = getTechStack();
  const techMap = useMemo(() => {
    const map = new Map<string, Technology>();
    data.technologies.forEach((t) => map.set(t.id, t));
    return map;
  }, [data.technologies]);

  const sortedRows = useMemo(
    () => [...data.rows].sort((a, b) => a.order - b.order),
    [data.rows],
  );

  return (
    <section
      className="tech-stack-section py-6 sm:py-8 lg:py-10 relative z-10 overflow-hidden"
      id="stack"
    >
        <SectionHeader pill={data.pill}>
          <h2
            className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold"
            style={{ color: "var(--tech-stack-heading)" }}
          >
            {data.heading}
          </h2>
        </SectionHeader>

        <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
          <div className="brick-layout">
            {sortedRows.map((row) => (
              <div key={row.id} className="brick-row">
                {row.technologyIds.map((techId) => {
                  const tech = techMap.get(techId);
                  if (!tech) return null;
                  return <TechCard key={`${row.id}-${tech.id}`} tech={tech} />;
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

function TechCard({ tech }: { tech: Technology }) {
  const Icon = useMemo(() => getIcon(tech.icon), [tech.icon]);

  return (
    <div
      className="tech-card"
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = `0 0 0 1px ${tech.color}22, 0 6px 20px ${tech.color}0d, inset 1px 0 0 ${tech.color}28`;
        el.style.borderColor = `${tech.color}2e`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "";
        el.style.borderColor = "";
      }}
    >
      <span className="tech-dot" style={{ background: tech.color }} />
      <span className="tech-icon-wrap">
        {Icon ? (
          <Icon
            style={{
              color: tech.bg || tech.color !== "#FFFFFF"
                ? tech.bg
                  ? "#fff"
                  : tech.color
                : "var(--tech-stack-icon-contrast)",
              backgroundColor: tech.bg ?? "transparent",
              padding: tech.bg ? "2px" : "0",
              borderRadius: tech.bg ? "2px" : "0",
              fontSize: "15px",
              flexShrink: 0,
            }}
          />
        ) : (
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              color: tech.color,
              letterSpacing: "-0.02em",
            }}
          >
            {tech.name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </span>
      <span className="tech-name">{tech.name}</span>
    </div>
  );
}
