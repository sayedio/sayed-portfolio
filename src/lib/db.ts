import "server-only";

import { Pool } from "pg";

declare global {
  var __neonPool: Pool | undefined;
  var __neonSchemaPromise: Promise<void> | undefined;
}

function getPool(): Pool {
  if (!global.__neonPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured");
    }
    global.__neonPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
  }
  return global.__neonPool;
}

export const db = getPool();

/**
 * Ensures all required PostgreSQL tables exist (idempotent).
 * Cached once per server process so subsequent queries have zero overhead.
 */
export async function ensureSchema(): Promise<void> {
  if (!global.__neonSchemaPromise) {
    global.__neonSchemaPromise = (async () => {
      await db.query(`
        CREATE TABLE IF NOT EXISTS portfolio_domains (
          domain_key TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS admin_users (
          id SERIAL PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS dashboard_activity (
          id SERIAL PRIMARY KEY,
          kind TEXT NOT NULL,
          domain TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS contact_messages (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })();
  }
  return global.__neonSchemaPromise;
}
