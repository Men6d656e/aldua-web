import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

/**
 * Absolute URL of this deployment. Explicit env wins; otherwise Vercel exposes
 * the deployment hostname. Login cannot work if this points at another host.
 */
function appBaseUrl(): string | undefined {
  const explicit = process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL;
  if (explicit) return trimTrailingSlash(explicit);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return undefined;
}

/** Origins allowed to post to /api/auth. A mismatch here silently breaks login. */
function trustedOrigins(): string[] {
  const values = [
    process.env.BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];

  if (process.env.NODE_ENV !== "production") {
    values.push("http://localhost:3000");
  }

  return Array.from(
    new Set(
      values
        .filter((value): value is string => Boolean(value))
        .map((value) => trimTrailingSlash(value)),
    ),
  );
}

const baseURL = appBaseUrl();

export const auth = betterAuth({
  ...(baseURL ? { baseURL } : {}),
  ...(process.env.BETTER_AUTH_SECRET
    ? { secret: process.env.BETTER_AUTH_SECRET }
    : {}),
  trustedOrigins: trustedOrigins(),
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
});
