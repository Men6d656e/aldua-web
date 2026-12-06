import { createAuthClient } from "better-auth/react";

/**
 * No absolute baseURL on purpose.
 *
 * The client always talks to the origin that served the page, so the same build
 * works on localhost, Vercel previews, vercel.app and the VPS. Pointing this at
 * NEXT_PUBLIC_APP_URL is what broke login on the hosted app: Next.js inlines
 * that value at build time, so a stale or localhost value sent auth requests to
 * the wrong host.
 */
export const authClient = createAuthClient();
