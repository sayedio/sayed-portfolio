"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/dashboard/PageHeader";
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

export default function ActivityPage() {
  const [entries, setEntries] = useState<ActivityEntry[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      fetch("/api/dashboard/activity", { cache: "no-store" })
        .then((r) => r.json())
        .then((data: { entries: ActivityEntry[] }) => {
          if (!cancelled) setEntries(data.entries);
        })
        .catch(() => {
          if (!cancelled) setEntries([]);
        });
    };
    load();
    const id = setInterval(load, 4000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Activity"
        description="A live tail of saves and changes from this server session. Clears when the server restarts - a real log will be added with the backend."
      />
      <div className="dash-card">
        {entries == null ? (
          <div className="dash-activity-empty">Loading…</div>
        ) : entries.length === 0 ? (
          <div className="dash-activity-empty">
            No activity yet - make a change on any panel to see it here.
          </div>
        ) : (
          <div className="dash-activity">
            {entries.map((a) => (
              <div key={a.id} className="dash-activity-row">
                <span className="dash-activity-kind">{a.kind}</span>
                <span className="dash-activity-message">{a.message}</span>
                {a.domain ? (
                  <span
                    className="dash-item-meta"
                    style={{ marginLeft: "auto", marginRight: 12 }}
                  >
                    {a.domain}
                  </span>
                ) : null}
                <span className="dash-activity-time">{timeAgo(a.ts)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
