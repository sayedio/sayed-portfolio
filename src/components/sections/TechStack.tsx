"use client";

import { useMemo, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icon-registry";
import type { TechStackData, Technology } from "@/types";
import "./TechStack.css";

type SkillCategory = "all" | "frontend" | "backend" | "ai" | "tools";

const CATEGORY_TABS: Array<{ id: SkillCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI & Data" },
  { id: "tools", label: "Tools" },
];

function classifyTech(name: string): Exclude<SkillCategory, "all"> {
  const n = name.toLowerCase();
  if (
    /react|next|tailwind|typescript|javascript|html|css|framer|redux|vite|vue|svelte/.test(
      n,
    )
  ) {
    return "frontend";
  }
  if (
    /node|express|postgres|mongo|redis|prisma|graphql|fastapi|nest|sql|firebase|supabase/.test(
      n,
    )
  ) {
    return "backend";
  }
  if (
    /python|pytorch|tensor|scikit|hugging|openai|langchain|pandas|numpy|ml|ai|cuda/.test(
      n,
    )
  ) {
    return "ai";
  }
  return "tools";
}

export default function TechStack({ data }: { data: TechStackData }) {
  const [category, setCategory] = useState<SkillCategory>("all");

  const techMap = useMemo(() => {
    const map = new Map<string, Technology>();
    data.technologies.forEach((t) => map.set(t.id, t));
    return map;
  }, [data.technologies]);

  const sortedRows = useMemo(
    () => [...data.rows].sort((a, b) => a.order - b.order),
    [data.rows],
  );

  const filteredTechs = useMemo(() => {
    if (category === "all") return [];
    return [...data.technologies]
      .sort((a, b) => a.order - b.order)
      .filter((t) => classifyTech(t.name) === category);
  }, [category, data.technologies]);

  const availableTabs = useMemo(() => {
    const counts = new Map<SkillCategory, number>();
    for (const t of data.technologies) {
      const c = classifyTech(t.name);
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return CATEGORY_TABS.filter(
      (tab) => tab.id === "all" || (counts.get(tab.id) ?? 0) > 0,
    );
  }, [data.technologies]);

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
        <div
          className="flex flex-wrap items-center gap-2 mb-6"
          role="tablist"
          aria-label="Skill categories"
        >
          {availableTabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--color-primary)]/18 text-[var(--color-primary)] border border-[var(--color-primary)]/40 font-semibold"
                    : "border border-[var(--color-outline-variant)]/45 bg-white/[0.02] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {category === "all" ? (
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
        ) : (
          <div className="tech-flow">
            {filteredTechs.map((tech) => (
              <TechCard key={tech.id} tech={tech} />
            ))}
          </div>
        )}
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
              color:
                tech.bg || tech.color !== "#FFFFFF"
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
