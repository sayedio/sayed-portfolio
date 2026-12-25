"use client";

import { useMemo } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getIcon } from "@/lib/icon-registry";
import type { AboutData } from "@/types";

interface InternalButton {
  id: string;
  label: string;
  url: string;
  variant: "primary" | "secondary";
  iconName: string | null;
  icon?: string;
  external?: boolean;
}

interface InternalStat {
  id: string;
  value: string;
  label: string;
  highlight: "live" | "neutral" | "current" | undefined;
}

interface InternalParagraph {
  id: string;
  text: string;
  order: number;
}

export default function About({ data }: { data: AboutData }) {
  const sortedParagraphs = useMemo(
    () =>
      [...(data.paragraphs as InternalParagraph[])].sort(
        (a, b) => a.order - b.order,
      ),
    [data.paragraphs],
  );

  return (
    <section className="flex flex-col pt-12 sm:pt-16 pb-16 sm:pb-24" id="about">
      <SectionHeader pill={data.pill}>
        <h2
          className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold"
          style={{ color: "var(--color-on-surface)" }}
        >
          {data.heading}
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] w-full mx-auto px-14 sm:px-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 7 cols: Minimal narrative + interests + CTAs */}
          <div className="md:col-span-7 space-y-6">
            <div className="space-y-4">
              {sortedParagraphs.map((p, idx) => (
                <p
                  key={p.id}
                  className={
                    idx === 0
                      ? "text-base sm:text-lg text-[var(--color-on-surface)] font-body leading-relaxed"
                      : "text-sm sm:text-base text-[var(--color-on-surface-variant)] font-body leading-relaxed"
                  }
                >
                  {p.text}
                </p>
              ))}
            </div>

            {data.interests && data.interests.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {data.interests.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-outline-variant)]/40 bg-white/[0.02] text-[var(--color-on-surface-variant)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3 pt-2">
              {data.buttons.map((btn) => (
                <AboutButtonLink key={btn.id} button={btn as InternalButton} />
              ))}
            </div>
          </div>

          {/* Right 5 cols: Clean framed portrait + minimal stats */}
          <div className="md:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] max-w-[340px] md:max-w-none mx-auto rounded-2xl overflow-hidden border border-[var(--color-outline-variant)]/50 bg-[#04070e] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
              {data.avatarUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={data.avatarUrl}
                    alt="Sayed Sheikh"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ filter: "contrast(1.04) saturate(0.92)" }}
                  />
                  {/* Subtle dark editorial vignette & theme rim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 35%, transparent 45%, rgba(3, 7, 18, 0.72) 100%), linear-gradient(to top, rgba(3, 7, 18, 0.85) 0%, transparent 32%)",
                    }}
                  />
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-headline font-bold text-5xl text-[var(--color-primary)]">
                    S
                  </span>
                </div>
              )}
            </div>

            {data.stats && data.stats.length > 0 ? (
              <div className="grid grid-cols-3 gap-2.5 max-w-[340px] md:max-w-none mx-auto">
                {data.stats.map((stat) => (
                  <StatCard key={stat.id} stat={stat as InternalStat} />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutButtonLink({ button }: { button: InternalButton }) {
  const iconKey = button.iconName ?? button.icon;
  const Icon = useMemo(() => getIcon(iconKey ?? undefined), [iconKey]);
  const className =
    button.variant === "primary"
      ? "inline-flex items-center justify-center gap-2 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-on-primary-fixed)] px-5 py-2.5 rounded-xl font-headline font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform"
      : "inline-flex items-center justify-center gap-2 border border-[var(--color-outline-variant)]/55 bg-white/[0.02] hover:border-[var(--color-primary)]/50 text-[var(--color-on-surface)] px-5 py-2.5 rounded-xl font-medium text-sm transition-colors";

  return (
    <a
      href={button.url}
      {...(button.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={className}
    >
      {Icon ? <Icon className="text-base" /> : null}
      <span>{button.label}</span>
    </a>
  );
}

function StatCard({ stat }: { stat: InternalStat }) {
  return (
    <div className="rounded-xl border border-[var(--color-outline-variant)]/45 bg-white/[0.02] px-2.5 py-3 text-center min-w-0">
      <div className="font-body text-sm sm:text-[15px] font-bold text-[var(--color-on-surface)] truncate">
        {stat.value}
      </div>
      <div className="text-[11px] text-[var(--color-on-surface-variant)] leading-tight mt-0.5">
        {stat.label.replace(/\n/g, " ")}
      </div>
    </div>
  );
}
