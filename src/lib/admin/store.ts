import "server-only";

import { db, ensureSchema } from "@/lib/db";

/**
 * Server-only PostgreSQL (Neon) store backing both the public site and the
 * admin dashboard. Every domain is stored as a JSONB row in `portfolio_domains`.
 *
 * Uses a single-query bulk loader + 60s in-memory cache so navigating between
 * routes (e.g. /blogs -> /) takes <1ms instead of 11 remote Neon round-trips.
 * Every `writeDomain` call updates the cache immediately so dashboard edits
 * are visible on the very next render.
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

type CacheEntry = { value: unknown; updatedAtMs: number; fetchedAt: number };

const CACHE_TTL_MS = 60_000;

declare global {
  var __domainCache: Map<DomainKey, CacheEntry> | undefined;
  var __bulkLoadPromise: Promise<void> | undefined;
}

const domainCache =
  global.__domainCache ?? (global.__domainCache = new Map<DomainKey, CacheEntry>());

async function loadAllDomainsIntoCache(): Promise<void> {
  if (!global.__bulkLoadPromise) {
    global.__bulkLoadPromise = (async () => {
      try {
        await ensureSchema();
        const res = await db.query<{
          domain_key: DomainKey;
          data: unknown;
          updated_at: Date;
        }>(`SELECT domain_key, data, updated_at FROM portfolio_domains`);
        const now = Date.now();
        for (const row of res.rows) {
          domainCache.set(row.domain_key, {
            value: row.data,
            updatedAtMs: new Date(row.updated_at).getTime(),
            fetchedAt: now,
          });
        }
      } finally {
        global.__bulkLoadPromise = undefined;
      }
    })();
  }
  return global.__bulkLoadPromise;
}

/**
 * Read a domain's JSONB payload from Neon PostgreSQL (backed by bulk cache).
 */
export async function readDomain<T>(domain: DomainKey): Promise<T> {
  const now = Date.now();
  const cached = domainCache.get(domain);
  if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.value as T;
  }

  await loadAllDomainsIntoCache();

  const hydrated = domainCache.get(domain);
  if (!hydrated) {
    throw new Error(`Missing domain "${domain}" in PostgreSQL portfolio_domains table`);
  }
  return hydrated.value as T;
}

/**
 * Persist a domain's JSONB payload to Neon PostgreSQL and update cache immediately.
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
  domainCache.set(domain, { value, updatedAtMs, fetchedAt: Date.now() });
  return updatedAtMs;
}

/**
 * Force a re-read of every domain from PostgreSQL on next access.
 */
export function invalidateAll(): void {
  domainCache.clear();
}
