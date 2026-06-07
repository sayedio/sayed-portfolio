import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Server-only JSON store backing the dashboard.
 *
 * Each domain is persisted as a single JSON file in a sibling `data/`
 * directory at the monorepo root (one level up from this Next.js app).
 *
 * Why outside the project root? Turbopack's file watcher is bounded by
 * `turbopack.root` (auto-detected to the directory holding `package-lock.json`
 * — i.e. the `client/` folder). The watcher has no opt-out for sub-paths in
 * Next.js 16.2.7. If the JSON files lived under `client/`, every dashboard
 * save would be detected as a project change → full recompile → every open
 * tab reloads. Keeping the data outside the watched tree means saves are
 * truly silent.
 *
 * Reads use an in-memory cache so navigation through the dashboard doesn't
 * hit the disk on every page; the cache is keyed on file mtime so a fresh
 * write from this process (or any other) is picked up on the next read.
 * Writes stamp the file with a trailing newline so subsequent git diffs
 * stay clean.
 *
 * NOTE: this is a best-effort persistence layer for the "no backend yet"
 * milestone. When the real backend lands, only the read/write functions in
 * this file need to change — every accessor in `src/lib/data.ts` and every
 * `saveXxx` server action will keep their signatures.
 */

const DATA_DIR = path.join(process.cwd(), "..", "data");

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

const FILE_FOR_DOMAIN: Record<DomainKey, string> = {
  site: "site.json",
  social: "social.json",
  header: "header.json",
  hero: "hero.json",
  "side-nav": "side-nav.json",
  journey: "journey.json",
  projects: "projects.json",
  about: "about.json",
  "tech-stack": "tech-stack.json",
  blog: "blog.json",
  contact: "contact.json",
  footer: "footer.json",
};

type CacheEntry = { value: unknown; mtimeMs: number };

const cache = new Map<DomainKey, CacheEntry>();

function filePath(domain: DomainKey): string {
  return path.join(DATA_DIR, FILE_FOR_DOMAIN[domain]);
}

/**
 * Read a domain's JSON, returning the parsed value. Cached in memory; if the
 * file mtime changes (e.g. after a save) the cache is refreshed automatically.
 */
export async function readDomain<T>(domain: DomainKey): Promise<T> {
  const fp = filePath(domain);
  const stat = await fs.stat(fp);
  const cached = cache.get(domain);
  if (cached && cached.mtimeMs === stat.mtimeMs) {
    return cached.value as T;
  }
  const raw = (await fs.readFile(fp, "utf8")).replace(/^\uFEFF/, "");
  const value = JSON.parse(raw) as T;
  cache.set(domain, { value, mtimeMs: stat.mtimeMs });
  return value;
}

/**
 * Write a domain's JSON. Pretty-prints with 2-space indent and a trailing
 * newline, matching the existing files in `src/data/`. Invalidates the cache
 * for that domain and returns the new mtime.
 */
export async function writeDomain<T>(domain: DomainKey, value: T): Promise<number> {
  const fp = filePath(domain);
  const json = `${JSON.stringify(value, null, 2)}\n`;
  await fs.writeFile(fp, json, "utf8");
  const stat = await fs.stat(fp);
  cache.delete(domain);
  return stat.mtimeMs;
}

/**
 * Force a re-read of every domain. Useful after a bulk restore from backup.
 */
export function invalidateAll(): void {
  cache.clear();
}
