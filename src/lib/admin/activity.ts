import "server-only";

import { db, ensureSchema } from "@/lib/db";
import type { ActivityEntry } from "@/lib/admin/types";

/**
 * PostgreSQL-backed activity log for the admin dashboard.
 */

export async function recordActivity(
  entry: Omit<ActivityEntry, "id" | "ts">,
): Promise<ActivityEntry> {
  await ensureSchema();
  const res = await db.query<{ id: number; created_at: Date }>(
    `INSERT INTO dashboard_activity (kind, domain, message)
     VALUES ($1, $2, $3)
     RETURNING id, created_at`,
    [entry.kind, entry.domain ?? "system", entry.message],
  );
  const row = res.rows[0];
  return {
    id: `act-${row.id}`,
    ts: new Date(row.created_at).getTime(),
    ...entry,
  };
}

export async function getActivity(limit = 50): Promise<ActivityEntry[]> {
  await ensureSchema();
  const res = await db.query<{
    id: number;
    kind: ActivityEntry["kind"];
    domain: string;
    message: string;
    created_at: Date;
  }>(
    `SELECT id, kind, domain, message, created_at
     FROM dashboard_activity
     ORDER BY created_at DESC
     LIMIT $1`,
    [limit],
  );
  return res.rows.map((r) => ({
    id: `act-${r.id}`,
    kind: r.kind,
    domain: r.domain as ActivityEntry["domain"],
    message: r.message,
    ts: new Date(r.created_at).getTime(),
  }));
}

export async function clearActivity(): Promise<void> {
  await ensureSchema();
  await db.query(`DELETE FROM dashboard_activity`);
}
