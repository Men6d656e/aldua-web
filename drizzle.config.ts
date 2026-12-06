import type { Config } from "drizzle-kit";
import { resolveDatabase } from "./lib/db/config";

/**
 * Migrations always use the direct (non-pooled) URL. For Neon that is
 * NEON_DATABASE_URL_UNPOOLED; for Docker it is the container URL.
 */
const target = resolveDatabase({ direct: true });

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: target.url,
  },
} satisfies Config;
