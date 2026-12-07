#!/usr/bin/env node
/**
 * Startup guard for the Docker PostgreSQL.
 *
 * Runs automatically before `npm run dev`, `npm run build` and `npm start`
 * (npm's pre* hooks). Without it, a stopped container shows up as a wall of
 * `ECONNREFUSED 127.0.0.1:5432` stack traces on every page instead of one clear
 * reason.
 *
 * Behaviour:
 *   DB_PROVIDER != docker   → no check (Neon is a remote host; nothing to start).
 *   DB reachable            → pass silently.
 *   Container stopped       → start it, wait for the port, then pass.
 *   Container missing       → create it from compose.yaml, wait, then pass.
 *   Still unreachable       → print exactly what to run and exit 1.
 *
 * Reads DOCKER_DATABASE_URL from .env.local via the `--env-file-if-exists` flag
 * in the package.json scripts. No dependencies beyond Node itself.
 */

import { execFileSync } from "node:child_process";
import net from "node:net";

const CONTAINER = "aldua-web-postgres";
const COMPOSE_SERVICE = "postgres";
const PROBE_TIMEOUT_MS = 1_500;
const START_TIMEOUT_MS = 30_000;
const POLL_INTERVAL_MS = 500;
const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);

const log = (message) => console.log(`[db-check] ${message}`);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function readTarget() {
  const raw = process.env.DOCKER_DATABASE_URL?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    return { host: url.hostname, port: Number(url.port || 5432) };
  } catch {
    return null;
  }
}

function probe({ host, port }) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    const finish = (ok) => {
      socket.destroy();
      resolve(ok);
    };

    socket.setTimeout(PROBE_TIMEOUT_MS);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
  });
}

function docker(args) {
  return execFileSync("docker", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function startDatabase() {
  let status = null;
  try {
    status = docker(["inspect", "-f", "{{.State.Status}}", CONTAINER]);
  } catch {
    status = null;
  }

  if (status === "running") {
    log(`${CONTAINER} is already running — waiting for PostgreSQL to accept connections`);
    return true;
  }

  if (status) {
    log(`${CONTAINER} is ${status} — starting it`);
    try {
      docker(["start", CONTAINER]);
      return true;
    } catch (error) {
      log(`docker start failed: ${error.stderr?.trim() || error.message}`);
      return false;
    }
  }

  log(`${CONTAINER} does not exist — creating it from compose.yaml`);
  try {
    docker(["compose", "up", "-d", COMPOSE_SERVICE]);
    return true;
  } catch (error) {
    log(`docker compose up failed: ${error.stderr?.trim() || error.message}`);
    return false;
  }
}

async function waitUntilReachable(target) {
  const deadline = Date.now() + START_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (await probe(target)) return true;
    await sleep(POLL_INTERVAL_MS);
  }

  return false;
}

function fail(target) {
  console.error(
    [
      "",
      `  PostgreSQL is not reachable at ${target.host}:${target.port}.`,
      "",
      "  Fix it with one of:",
      "    npm run db:up                    # docker compose up -d postgres",
      `    docker start ${CONTAINER}`,
      "",
      "  Then check:",
      `    docker logs ${CONTAINER}`,
      `    docker port ${CONTAINER}`,
      "",
      "  DB_PROVIDER is still \"docker\"; no other database is used.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}

async function main() {
  const provider = process.env.DB_PROVIDER?.trim().toLowerCase();

  if (provider !== "docker") {
    // neon (Vercel/VPS) or a missing DB_PROVIDER — nothing local to start.
    return;
  }

  const target = readTarget();
  if (!target) {
    log("DOCKER_DATABASE_URL is not set — the app will report the missing variable");
    return;
  }

  const address = `${target.host}:${target.port}`;

  if (await probe(target)) {
    log(`PostgreSQL reachable at ${address}`);
    return;
  }

  if (!LOCAL_HOSTS.has(target.host)) {
    console.error(`[db-check] PostgreSQL at ${address} is not reachable (remote host — not auto-starting)`);
    process.exit(1);
  }

  log(`PostgreSQL at ${address} is not reachable — trying to start the container`);

  if (!startDatabase()) {
    fail(target);
  }

  if (!(await waitUntilReachable(target))) {
    fail(target);
  }

  log(`PostgreSQL reachable at ${address}`);
}

main().catch((error) => {
  console.error(`[db-check] unexpected error: ${error.message}`);
  process.exit(1);
});
