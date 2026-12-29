import pg from "pg";

export type DbStatus = "ok" | "not_configured" | "error";

export interface DbHealth {
  status: DbStatus;
  latencyMs?: number;
}

let pool: pg.Pool | null = null;

// Lazy so DATABASE_URL is read after dotenv.config() runs in server.ts.
export function getPool(): pg.Pool | null {
  if (pool) return pool;

  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  pool = new pg.Pool({
    connectionString,
    max: 10,
    connectionTimeoutMillis: 3000,
    query_timeout: 3000,
  });
  pool.on("error", (err) => {
    console.error("[db] Error inesperado en el pool de PostgreSQL:", err.message);
  });
  return pool;
}

export async function checkDb(): Promise<DbHealth> {
  const db = getPool();
  if (!db) return { status: "not_configured" };

  const start = Date.now();
  try {
    await db.query("SELECT 1");
    return { status: "ok", latencyMs: Date.now() - start };
  } catch (err) {
    console.error("[db] Health check de PostgreSQL falló:", (err as Error).message);
    return { status: "error" };
  }
}
