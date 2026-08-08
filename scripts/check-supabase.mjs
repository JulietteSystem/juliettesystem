import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

function loadEnv() {
  const raw = readFileSync(".env.local", "utf8");
  const env = {};
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    env[trimmed.slice(0, idx)] = trimmed.slice(idx + 1);
  }
  return env;
}

const env = loadEnv();
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("ENV_MISSING");
  process.exit(1);
}

console.log("ENV_OK", { url, keyPrefix: key.slice(0, 12) + "..." });

const supabase = createClient(url, key);

async function main() {
  const { data: auth, error: authError } = await supabase.auth.getSession();
  console.log("AUTH", authError?.message ?? "ok", auth.session ? "has_session" : "no_session");

  for (const table of [
    "profiles",
    "clients",
    "projects",
    "activities",
    "documents",
    "project_members",
    "calendar_events",
    "estimates",
  ]) {
    const { error, count } = await supabase.from(table).select("*", { count: "exact", head: true });
    console.log("TABLE", table, error?.message ?? "ok", "count=", count ?? 0);
  }
}

main().catch((err) => {
  console.error("FATAL", err.message);
  process.exit(1);
});
