"use client";

import Link from "next/link";
import { useEditor } from "@/lib/admin/editor";
import { summarise } from "@/lib/admin/types";
import { PANEL_BY_SLUG, PANELS, panelHref } from "@/lib/admin/panels";
import { getIcon } from "@/lib/icon-registry";
import { useEffect, useState } from "react";
import type { ActivityEntry } from "@/lib/admin/types";

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return new Date(ts).toLocaleString();
}

export function OverviewCards() {
  const { snapshot } = useEditor();
  const stats = summarise(snapshot);
  const [activity, setActivity] = useState<ActivityEntry[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dashboard/activity", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: { entries: ActivityEntry[] }) => {
        if (!cancelled) setActivity(data.entries);
      })
      .catch(() => {
        if (!cancelled) setActivity([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const cardList: { slug: string; value: number; suffix?: string }[] = [
    { slug: "site", value: stats.site, suffix: "settings" },
    { slug: "socials", value: stats.socials, suffix: "links" },
    { slug: "header", value: stats.headerNav, suffix: "nav items" },
    { slug: "hero", value: stats.heroCtas, suffix: "CTAs" },
    { slug: "side-nav", value: stats.sideNavItems, suffix: "icons" },
    { slug: "journey", value: stats.journeyEntries, suffix: "entries" },
    { slug: "work", value: stats.projects, suffix: "projects" },
    { slug: "about", value: stats.aboutStats, suffix: "stats" },
    { slug: "tech-stack", value: stats.techs, suffix: "techs" },
    { slug: "blog", value: stats.posts, suffix: "posts" },
    { slug: "contact", value: stats.contactSocials, suffix: "socials" },
    { slug: "footer", value: stats.footerLinks, suffix: "links" },
  ];

  return (
    <div className="dash-section">
      <div className="dash-overview-grid">
        {cardList.map(({ slug, value, suffix }) => {
          const panel = PANEL_BY_SLUG[slug];
          if (!panel) return null;
          const Icon = getIcon(panel.icon);
          return (
            <Link key={slug} href={panelHref(slug)} className="dash-stat-card">
              <span className="dash-stat-icon">{Icon ? <Icon /> : null}</span>
              <span className="dash-stat-value">{value}</span>
              <span className="dash-stat-label">
                {panel.label} · {suffix}
              </span>
            </Link>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 18,
          marginTop: 24,
        }}
      >
        <div className="dash-card">
          <div className="dash-card-title">Welcome back, {snapshot.site.author.name}</div>
          <div className="dash-card-sub">
            {snapshot.site.tagline} — you can edit every section of your portfolio from the sidebar.
            All edits are saved to <code>src/data/*.json</code> for now. Authentication and a real
            backend will land in a follow-up.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
            {PANELS.filter((p) => p.group === "content" && p.domain).map((p) => {
              const Icon = getIcon(p.icon);
              return (
                <Link
                  key={p.slug}
                  href={panelHref(p.slug)}
                  className="dash-btn dash-btn--sm"
                >
                  {Icon ? <Icon /> : null} {p.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-title">Recent activity</div>
          <div className="dash-card-sub">Saves and changes from this server session.</div>
          {activity == null ? (
            <div className="dash-activity-empty">Loading…</div>
          ) : activity.length === 0 ? (
            <div className="dash-activity-empty">
              No activity yet — make a change on any panel to see it here.
            </div>
          ) : (
            <div className="dash-activity">
              {activity.slice(0, 8).map((a) => (
                <div key={a.id} className="dash-activity-row">
                  <span className="dash-activity-kind">{a.kind}</span>
                  <span className="dash-activity-message">{a.message}</span>
                  <span className="dash-activity-time">{timeAgo(a.ts)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
