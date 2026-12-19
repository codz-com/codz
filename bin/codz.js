#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const SITE = process.env.CODZ_BASE_URL || "https://codz.com";
const MAC_BIN = "/Applications/Codz.app/Contents/MacOS/Codz";
const args = process.argv.slice(2);
const cmd = args[0];

const HELP = `codz — Official Codz CLI

Usage:
  codz sandbox [me|usage|trackers|issues|machines]   Query the zero-auth Codz API sandbox
  codz api <path> [--method GET|POST|PATCH] [--data '<json>']
                                                     Call the Codz REST API (uses CODZ_API_KEY)
  codz docs <query>                                  Search Codz documentation via /ask
  codz version                                       Print CLI version
  codz <mac-command> [args...]                       Delegates to Codz.app CLI on macOS when installed

Docs: https://codz.com/cli  |  API: https://codz.com/developers  |  Sandbox: https://codz.com/sandbox
`;

async function requestJson(url, init = {}) {
  const res = await fetch(url, init);
  const text = await res.text();
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = { raw: text };
  }
  if (!res.ok) {
    console.error(JSON.stringify({ status: res.status, error: parsed }, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify(parsed, null, 2));
}

if (!cmd || cmd === "-h" || cmd === "--help" || cmd === "help") {
  console.log(HELP);
  process.exit(0);
}

if (cmd === "-v" || cmd === "--version" || cmd === "version") {
  console.log("0.1.0");
  process.exit(0);
}

if (cmd === "sandbox") {
  const sub = args[1] ? `/${args[1].replace(/^\/+/, "")}` : "";
  await requestJson(`${SITE}/api/v1/sandbox${sub}`, { headers: { accept: "application/json" } });
  process.exit(0);
}

if (cmd === "api") {
  const rel = args[1];
  if (!rel) {
    console.error("Usage: codz api <path> (e.g. codz api /me)");
    process.exit(2);
  }
  const apiKey = process.env.CODZ_API_KEY;
  const methodIdx = args.indexOf("--method");
  const method = methodIdx >= 0 && args[methodIdx + 1] ? args[methodIdx + 1].toUpperCase() : "GET";
  const dataIdx = args.indexOf("--data");
  const body = dataIdx >= 0 ? args[dataIdx + 1] : undefined;
  const headers = { accept: "application/json" };
  if (apiKey) headers.authorization = `Bearer ${apiKey}`;
  if (body) headers["content-type"] = "application/json";
  const path = rel.startsWith("/") ? rel : `/${rel}`;
  await requestJson(`${SITE}/api/v1${path}`, { method, headers, ...(body ? { body } : {}) });
  process.exit(0);
}

if (cmd === "docs") {
  const query = args.slice(1).join(" ").trim();
  if (!query) {
    console.error("Usage: codz docs <query>");
    process.exit(2);
  }
  await requestJson(`${SITE}/ask?query=${encodeURIComponent(query)}`, { headers: { accept: "application/json" } });
  process.exit(0);
}

if (process.platform === "darwin" && existsSync(MAC_BIN)) {
  const res = spawnSync(MAC_BIN, args, { stdio: "inherit" });
  process.exit(res.status ?? 1);
}

console.error(`Unknown command '${cmd}'. Run 'codz --help' or install Codz.app on macOS for local commands.`);
process.exit(2);
