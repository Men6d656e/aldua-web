import dns from "node:dns";
import net from "node:net";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { describeDatabaseTarget, resolveDatabase } from "./config";

// Neon publishes both A and AAAA records for the same host. On networks with
// no working IPv6 route, Node's happy-eyeballs can abort the whole connection
// instead of falling back to IPv4, so resolve IPv4 first and connect to one
// address. Without this a Neon connection intermittently times out.
dns.setDefaultResultOrder("ipv4first");
net.setDefaultAutoSelectFamily(false);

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
