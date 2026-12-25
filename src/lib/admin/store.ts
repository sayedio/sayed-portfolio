import "server-only";

import { db, ensureSchema } from "@/lib/db";

/**
 * Server-only PostgreSQL (Neon) store backing both the public site and the
 * admin dashboard. Every domain is stored as a JSONB row in `portfolio_domains`.
 */

export type DomainKey =
  | "site"
  | "social"
  | "header"
  | "hero"
  | "side-nav"
  | "journey"
  | "projects"
  | "about"
  | "tech-stack"
  | "blog"
  | "contact"
  | "footer";

type CacheEntry = { value: unknown; updatedAtMs: number };

const domainCache = new Map<DomainKey, CacheEntry>();

/**
 * Read a domain's JSONB payload from Neon PostgreSQL.
 */
export async function readDomain<T>(domain: DomainKey): Promise<T> {
  await ensureSchema();
  const res = await db.query<{ data: T; updated_at: Date }>(
    `SELECT data, updated_at FROM portfolio_domains WHERE domain_key = $1`,
    [domain],
  );

  if (res.rowCount === 0 || !res.rows[0]) {
    throw new Error(`Missing domain "${domain}" in PostgreSQL portfolio_domains table`);
  }

  return res.rows[0].data;
}

/**
 * Persist a domain's JSONB payload to Neon PostgreSQL and invalidate its cache.
 */
export async function writeDomain<T>(domain: DomainKey, value: T): Promise<number> {
  await ensureSchema();
  const res = await db.query<{ updated_at: Date }>(
    `INSERT INTO portfolio_domains (domain_key, data, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (domain_key)
     DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
     RETURNING updated_at`,
    [domain, JSON.stringify(value)],
  );
  const updatedAtMs = res.rows[0]
    ? new Date(res.rows[0].updated_at).getTime()
    : Date.now();
  domainCache.set(domain, { value, updatedAtMs });
  return updatedAtMs;
}

/**
 * Force a re-read of every domain from PostgreSQL on next access.
 */
export function invalidateAll(): void {
  domainCache.clear();
}
