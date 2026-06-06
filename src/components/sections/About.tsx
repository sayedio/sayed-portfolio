"use client";

 

// The icon registry in this file is a module-level Map. The looked-up
// component reference is stable across renders, but the React 19
// static-components rule cannot statically verify this and therefore flags
// any function that returns a component during render. The pattern below is
// the established convention for icon libraries.

import { useEffect, useMemo, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { getIcon } from "@/lib/icon-registry";
import type { AboutData } from "@/types";

/** A single day's contribution count (from GitHub, or random fallback). */
interface ContributionDay {
  date: string;
  count: number;
}

interface InternalButton {
  id: string;
  label: string;
  url: string;
  variant: "primary" | "secondary";
  iconName: string | null;
  external: boolean;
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

const CONTRIBUTION_DAYS = 371; // 53 weeks * 7
const CONTRIBUTION_WEEKS = 53;

function generateFallbackContributions(): ContributionDay[] {
  const out: ContributionDay[] = [];
  const today = new Date();
  for (let i = CONTRIBUTION_DAYS - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    out.push({
      date: date.toISOString().split("T")[0],
      count: Math.floor(Math.random() * 51),
    });
  }
  return out;
}

function getContributionColor(count: number): string {
  if (count === 0) return "bg-[#1f2937]";
  if (count <= 5) return "bg-[#0d9488]";
  if (count <= 15) return "bg-[#14b8a6]";
  if (count <= 25) return "bg-[#2dd4bf]";
  return "bg-[#5eead4]";
}

function getMonthLabels(): { month: string; offset: number }[] {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const labels: { month: string; offset: number }[] = [];
  const today = new Date();

  for (let i = 0; i < 12; i++) {
    const date = new Date(today.getFullYear(), today.getMonth() - 11 + i, 1);
    const weekOffset = Math.floor(
      (CONTRIBUTION_DAYS -
        (today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)) / 7,
    );
    if (weekOffset >= 0 && weekOffset < CONTRIBUTION_WEEKS) {
      labels.push({ month: months[date.getMonth()], offset: weekOffset });
    }
  }
  return labels;
}

export default function About({ data }: { data: AboutData }) {
  const [contributionData, setContributionData] = useState<ContributionDay[]>([]);
  const [contributionsLoaded, setContributionsLoaded] = useState(false);

  useEffect(() => {
    if (!data.githubActivity.enabled) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setContributionsLoaded(true);
      return;
    }
    // In the future, fetch from /api/github-contributions. For now, fallback
    // to random data so the visual matches the original site.
    setContributionData(generateFallbackContributions());
    setContributionsLoaded(true);
  }, [data.githubActivity.enabled]);

  const monthLabels = useMemo(() => getMonthLabels(), []);
  const weeks = useMemo(() => {
    const w: ContributionDay[][] = [];
    for (let i = 0; i < CONTRIBUTION_WEEKS; i++) {
      const slice = contributionData.slice(i * 7, (i + 1) * 7);
      if (slice.length > 0) w.push(slice);
    }
    return w;
  }, [contributionData]);

  const totalContributions = useMemo(
    () => contributionData.reduce((sum, d) => sum + d.count, 0),
    [contributionData],
  );

  const sortedParagraphs = useMemo(
    () =>
      [...(data.paragraphs as InternalParagraph[])].sort(
        (a, b) => a.order - b.order,
      ),
    [data.paragraphs],
  );

  return (
    <section
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-24 bg-[var(--color-surface-container-low)] relative z-10 overflow-hidden"
      id="about"
    >
      <div className="max-w-[1024px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              {data.heading}
            </h2>

            <div className="space-y-6 text-base sm:text-lg text-gray-300 font-body leading-relaxed">
              {sortedParagraphs.map((p) => (
                <p key={p.id}>{p.text}</p>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {data.buttons.map((btn) => (
                <AboutButtonLink
                  key={btn.id}
                  button={btn as InternalButton}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {data.githubActivity.enabled && (
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wide mb-4">
                  {data.githubActivity.cardTitle}
                </h3>
                <p className="text-base text-gray-300 mb-4">
                  {contributionsLoaded
                    ? `${totalContributions.toLocaleString()} ${data.githubActivity.contributionLabel}`
                    : `… ${data.githubActivity.contributionLabel}`}
                </p>

                <div className="overflow-x-auto pb-3">
                  <div className="inline-block min-w-full">
                    <div className="flex gap-[3px] mb-2 pl-9">
                      {monthLabels.map((label, i) => (
                        <div
                          key={i}
                          className="flex-shrink-0"
                          style={{
                            width: `10px`,
                            marginLeft:
                              i > 0
                                ? `${
                                    (label.offset -
                                      monthLabels[i - 1].offset -
                                      1) *
                                    13
                                  }px`
                                : `${label.offset * 13}px`,
                          }}
                        >
                          <span className="text-[9px] text-gray-500">
                            {label.month}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-[3px]">
                      <div className="flex flex-col gap-[3px] justify-between pr-2 flex-shrink-0">
                        <span className="text-[9px] text-gray-500 h-[10px] leading-[10px]">Mon</span>
                        <span className="text-[9px] text-transparent h-[10px]">.</span>
                        <span className="text-[9px] text-gray-500 h-[10px] leading-[10px]">Wed</span>
                        <span className="text-[9px] text-transparent h-[10px]">.</span>
                        <span className="text-[9px] text-gray-500 h-[10px] leading-[10px]">Fri</span>
                        <span className="text-[9px] text-transparent h-[10px]">.</span>
                        <span className="text-[9px] text-transparent h-[10px]">.</span>
                      </div>

                      {weeks.map((week, weekIndex) => (
                        <div
                          key={weekIndex}
                          className="flex flex-col gap-[3px] flex-shrink-0"
                        >
                          {week.map((day, dayIndex) => (
                            <div
                              key={dayIndex}
                              className={`w-[10px] h-[10px] rounded-[2px] transition-all cursor-pointer hover:ring-1 hover:ring-gray-400 hover:ring-offset-1 ${getContributionColor(day.count)}`}
                              title={`${day.count} contributions on ${day.date}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 text-xs text-gray-500 mt-3">
                  <span>Less</span>
                  <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#1f2937]" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#0d9488]" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#14b8a6]" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#2dd4bf]" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#5eead4]" />
                  </div>
                  <span>More</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-4">
              {data.stats.map((stat) => (
                <StatCard key={stat.id} stat={stat as InternalStat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutButtonLink({ button }: { button: InternalButton }) {
  const Icon = useMemo(
    () => getIcon(button.iconName ?? undefined),
    [button.iconName],
  );
  const className =
    button.variant === "primary"
      ? "flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium text-base transition-colors"
      : "flex items-center justify-center gap-2.5 bg-[#2a2a2a] hover:bg-[#333] text-white px-6 py-3 rounded-lg font-medium text-base transition-colors";

  return (
    <a
      href={button.url}
      {...(button.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={className}
    >
      {button.variant === "primary" && Icon ? (
        <Icon className="text-xl" />
      ) : null}
      {button.label}
      {Icon ? (
        <span className="text-2xl">
          <Icon />
        </span>
      ) : null}
    </a>
  );
}

function StatCard({ stat }: { stat: InternalStat }) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 relative group cursor-pointer hover:border-[#3a3a3a] transition-colors">
      {stat.highlight === "current" ? (
        <div className="absolute top-4 left-4">
          <div className="w-2 h-2 rounded-full bg-green-500" />
        </div>
      ) : (
        <div className="absolute top-4 right-4 text-gray-600">
          {stat.highlight === "live" ? (
            <FaArrowRight className="text-sm" />
          ) : stat.highlight === "neutral" ? (
            <div className="text-sm">≈</div>
          ) : null}
        </div>
      )}

      {stat.highlight === "current" ? (
        <>
          <div className="text-xs text-gray-400 mb-2 pt-4">
            {stat.label.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i < stat.label.split("\n").length - 1 && <br />}
              </span>
            ))}
          </div>
          <div className="text-base font-bold text-white">{stat.value}</div>
        </>
      ) : (
        <>
          <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
          <div className="text-xs text-gray-400 leading-tight">
            {stat.label.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i < stat.label.split("\n").length - 1 && <br />}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
