import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

interface DbHolder {
  client: ReturnType<typeof postgres>;
  db: Database;
}

const globalForDb = globalThis as unknown as { sumaDb?: DbHolder };

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/**
 * Lazily create a pooled Postgres client. The connection is only opened when an
 * account route actually runs, so the site builds and serves static pages even
 * when no database is configured.
 */
export function getDb(): Database {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  if (!globalForDb.sumaDb) {
    const client = postgres(url, {
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      // Works with transaction-mode poolers (Supabase, Neon, etc.).
      prepare: false,
    });
    globalForDb.sumaDb = { client, db: drizzle(client, { schema }) };
  }
  return globalForDb.sumaDb.db;
}
