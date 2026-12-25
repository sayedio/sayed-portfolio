"use client";

import { useMemo, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import type { JourneyData } from "@/types";

export default function Journey({ data }: { data: JourneyData }) {
  const sortedTabs = useMemo(
    () => [...data.tabs].sort((a, b) => a.order - b.order),
    [data.tabs],
  );
  const [activeTabId, setActiveTabId] = useState<string>(
    sortedTabs[0]?.id ?? "",
  );

  const activeTab =
    sortedTabs.find((t) => t.id === activeTabId) ?? sortedTabs[0];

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

      <div className="max-w-[1024px] mx-auto px-6 sm:px-8 md:px-12">
        {sortedTabs.length > 1 && (
          <div
            className="flex justify-center mb-10 sm:mb-12 lg:mb-16"
            role="tablist"
            aria-label="Journey sections"
          >
            <div
              className="glass-panel p-1 sm:p-1.5 rounded-lg border flex gap-1 sm:gap-2"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              {sortedTabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTabId === tab.id}
                  aria-controls={`journey-panel-${tab.id}`}
                  id={`journey-tab-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 rounded-md text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 ${
                    activeTabId === tab.id ? "active-tab" : "inactive-tab"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab && (
          <ol
            key={activeTab.id}
            id={`journey-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`journey-tab-${activeTab.id}`}
            className="tab-content active journey-timeline"
          >
            {activeTab.entries
              .slice()
              .sort((a, b) => a.order - b.order)
              .map((entry) => (
                <li
                  key={entry.id}
                  className={`journey-entry${
                    entry.isCurrent ? " journey-entry--current" : ""
                  }`}
                >
                  <div className="journey-rail" aria-hidden>
                    <div className="journey-dot" />
                  </div>

                  <div className="journey-content">
                    <header className="journey-header">
                      <div className="journey-meta">
                        <h3 className="journey-title">{entry.title}</h3>
                        <div className="journey-org">
                          {[entry.organization, entry.employmentType]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                        {entry.location || entry.workMode ? (
                          <div className="journey-location">
                            {[entry.location, entry.workMode]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        ) : null}
                      </div>
                      <div className="journey-period">{entry.period}</div>
                    </header>

                    {entry.grade ? (
                      <p className="journey-grade">Grade: {entry.grade}</p>
                    ) : null}

                    {entry.bullets && entry.bullets.length > 0 ? (
                      <ul className="journey-bullets">
                        {entry.bullets.map((bullet, i) => (
                          <li key={i} className="journey-bullet">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : entry.description ? (
                      <p className="journey-description">
                        {entry.description}
                      </p>
                    ) : null}

                    {entry.skills?.some(Boolean) ? (
                      <ul className="journey-skills" aria-label="Skills">
                        {entry.skills.filter(Boolean).map((skill) => (
                          <li key={skill} className="journey-skill">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
          </ol>
        )}
      </div>
    </section>
  );
}
