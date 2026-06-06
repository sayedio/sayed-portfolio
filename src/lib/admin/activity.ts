import "server-only";

import type { ActivityEntry } from "@/lib/admin/types";

/**
 * Tiny in-memory activity log for the dashboard. Resets on server restart.
 * When a real backend lands, swap this for a persisted log table.
 */

const log: ActivityEntry[] = [];
const MAX_ENTRIES = 200;

let counter = 0;

export function recordActivity(entry: Omit<ActivityEntry, "id" | "ts">): ActivityEntry {
  const full: ActivityEntry = {
    id: `act-${Date.now()}-${counter++}`,
    ts: Date.now(),
    ...entry,
  };
  log.unshift(full);
  if (log.length > MAX_ENTRIES) log.length = MAX_ENTRIES;
  return full;
}

export function getActivity(limit = 50): ActivityEntry[] {
  return log.slice(0, limit);
}

export function clearActivity(): void {
  log.length = 0;
}
