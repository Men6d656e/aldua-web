import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { describeDatabaseTarget, resolveDatabase } from "./config";

const target = resolveDatabase();

const globalForDb = globalThis as unknown as {
  alduaPool?: Pool;
};

const pool =
  globalForDb.alduaPool ??
  new Pool({
    connectionString: target.url,
  });

if (process.env.NODE_ENV !== "production") {
  // Reuse the pool across dev hot reloads instead of leaking a new one each time.
  globalForDb.alduaPool = pool;
}

export const db = drizzle(pool);
export { pool, target as databaseTarget };

console.info(`[db] ${describeDatabaseTarget(target)}`);
