/**
 * The one place that decides which PostgreSQL this app talks to.
 *
 * DB_PROVIDER is the only switch:
 *   docker → DOCKER_DATABASE_URL          (PostgreSQL container, local dev or VPS)
 *   neon   → NEON_DATABASE_URL            (Neon cloud, used by Vercel)
 *
 * Migrations (`drizzle-kit push`) use the direct/unpooled URL:
 *   docker → DOCKER_DATABASE_URL
 *   neon   → NEON_DATABASE_URL_UNPOOLED
 *
 * Nothing else in the code reads a database URL. If a provider's variable is
 * missing the app fails loudly instead of silently connecting somewhere else.
 */

export type DbProvider = "docker" | "neon";

const PROVIDER_LABEL: Record<DbProvider, string> = {
  docker: "Docker PostgreSQL",
  neon: "Neon cloud PostgreSQL",
};

const APP_URL_VAR: Record<DbProvider, string> = {
  docker: "DOCKER_DATABASE_URL",
  neon: "NEON_DATABASE_URL",
};

const DIRECT_URL_VAR: Record<DbProvider, string> = {
  docker: "DOCKER_DATABASE_URL",
  neon: "NEON_DATABASE_URL_UNPOOLED",
};

/** Read and validate DB_PROVIDER. Never guess a default. */
export function readDbProvider(): DbProvider {
  const value = process.env.DB_PROVIDER?.trim().toLowerCase();

  if (!value) {
    throw new Error(
      'DB_PROVIDER is not set. Use "docker" for the local/VPS PostgreSQL container ' +
        'or "neon" for the Neon cloud database. See .env.example.',
    );
  }

  if (value !== "docker" && value !== "neon") {
    throw new Error(
      `DB_PROVIDER="${value}" is not supported. Use "docker" or "neon".`,
    );
  }

  return value;
}

export type DatabaseTarget = {
  provider: DbProvider;
  label: string;
  url: string;
  /** The env var the URL actually came from, for the startup log. */
  envVar: string;
  direct: boolean;
  host: string;
};

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "unparseable-url";
  }
}

function firstSet(names: string[]): { name: string; value: string } | null {
  for (const name of names) {
    const value = process.env[name]?.trim();
    if (value) return { name, value };
  }
  return null;
}

/**
 * Resolve the connection URL for the configured provider.
 *
 * `direct` asks for the non-pooled URL (migrations). The three Neon variables
 * managed by the Vercel integration (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`)
 * are accepted as a fallback so a freshly linked Vercel project still boots.
 */
export function resolveDatabase(options: { direct?: boolean } = {}): DatabaseTarget {
  const direct = options.direct ?? false;
  const provider = readDbProvider();
  const envVar = direct ? DIRECT_URL_VAR[provider] : APP_URL_VAR[provider];

  if (provider === "docker" && process.env.VERCEL) {
    throw new Error(
      "DB_PROVIDER=docker cannot work on Vercel: the container is not reachable from " +
        "the serverless runtime. Set DB_PROVIDER=neon there, or deploy on the VPS.",
    );
  }

  const candidates =
    provider === "neon"
      ? [envVar, direct ? "DATABASE_URL_UNPOOLED" : "DATABASE_URL", "POSTGRES_URL"]
      : [envVar];

  const found = firstSet(candidates);
  if (!found) {
    throw new Error(
      `DB_PROVIDER=${provider} but none of ${candidates.join(", ")} is set. ` +
        "Add the connection string to .env.local (local) or to the host's env (Vercel/VPS).",
    );
  }

  return {
    provider,
    label: PROVIDER_LABEL[provider],
    url: found.value,
    envVar: found.name,
    direct,
    host: hostOf(found.value),
  };
}

/** One-line, credential-free description for the startup log. */
export function describeDatabaseTarget(target: DatabaseTarget) {
  const lookup = target.direct ? "direct" : "pooled";
  const environment = process.env.NODE_ENV ?? "development";
  return (
    `provider=${target.provider} (${target.label}) ` +
    `env=${environment} url=${lookup}:${target.envVar} ` +
    `host=${target.host}`
  );
}
