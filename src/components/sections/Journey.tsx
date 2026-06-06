"use client";

import { useMemo, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getJourney } from "@/lib/data";
import type { JourneyEntry, JourneyTab } from "@/types";

export default function Journey() {
  const data = getJourney();
  const sortedTabs = useMemo(
    () => [...data.tabs].sort((a, b) => a.order - b.order),
    [data.tabs],
  );
  const [activeTabId, setActiveTabId] = useState<string>(sortedTabs[0]?.id ?? "");

  const activeTab = sortedTabs.find((t) => t.id === activeTabId) ?? sortedTabs[0];

  return (
    <section
      className="py-8 sm:py-12 lg:py-16 relative overflow-hidden z-10"
      id="journey"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-[var(--color-primary)]/5 rounded-full blur-[150px] -z-10"></div>

      <SectionHeader pill={data.pill}>
        <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {data.heading}
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
        {sortedTabs.length > 1 && (
          <div className="flex justify-center mb-10 sm:mb-12 lg:mb-16">
            <div className="glass-panel p-1 sm:p-1.5 rounded-full border border-white/10 flex gap-1 sm:gap-2">
              {sortedTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all ${
                    activeTabId === tab.id ? "active-tab" : "inactive-tab"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab && <TabPanel tab={activeTab} />}
      </div>
    </section>
  );
}

function TabPanel({ tab }: { tab: JourneyTab }) {
  const entries = [...tab.entries].sort((a, b) => a.order - b.order);

  return (
    <div
      key={tab.id}
      className="tab-content active space-y-8 sm:space-y-10 lg:space-y-12 relative before:absolute before:left-[9px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10"
    >
      {entries.map((entry) => (
        <EntryItem key={entry.id} entry={entry} />
      ))}
    </div>
  );
}

function EntryItem({ entry }: { entry: JourneyEntry }) {
  const hasBullets = !!entry.bullets && entry.bullets.length > 0;

  return (
    <div className="relative pl-8 sm:pl-10 lg:pl-12 group">
      <div
        className={`absolute left-0 top-1.5 w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] rounded-full bg-[var(--color-surface-container)] border-2 transition-all z-10 ${
          entry.isCurrent
            ? "border-[var(--color-primary)] group-hover:shadow-[0_0_15px_var(--color-primary)]"
            : "border-white/20 group-hover:border-[var(--color-secondary)]"
        }`}
      ></div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
        <div>
          <h3 className="font-headline text-base sm:text-lg lg:text-xl font-bold text-[var(--color-on-surface)]">
            {entry.title}
          </h3>
          <div className="font-body text-sm sm:text-base text-[var(--color-secondary)] font-medium tracking-wide">
            {entry.organization}
          </div>
        </div>
        <div className="font-body text-[10px] sm:text-xs lg:text-sm font-bold uppercase tracking-widest text-[var(--color-on-surface-variant)] bg-white/5 px-2 sm:px-3 py-1 rounded-full w-fit">
          {entry.period}
        </div>
      </div>
      {hasBullets ? (
        <ul className="font-body text-xs sm:text-sm lg:text-base text-[var(--color-on-surface-variant)] space-y-1 sm:space-y-2 list-disc list-inside">
          {entry.bullets!.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      ) : entry.description ? (
        <p className="font-body text-xs sm:text-sm lg:text-base text-[var(--color-on-surface-variant)]">
          {entry.description}
        </p>
      ) : null}
    </div>
  );
}
