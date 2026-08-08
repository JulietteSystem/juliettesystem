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
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function probe(name, fn) {
  const result = await fn();
  const err = result.error?.message ?? result.error?.code ?? null;
  console.log(name, err ?? "ok", JSON.stringify(result.data ?? result.count ?? null));
}

async function main() {
  await probe("profiles_select", async () => supabase.from("profiles").select("id").limit(1));
  await probe("projects_select", async () => supabase.from("projects").select("id,due_date").limit(1));
  await probe("estimate_items_select", async () => supabase.from("estimate_items").select("id").limit(1));
  await probe("seed_rpc", async () =>
    supabase.rpc("seed_demo_data", { p_user_id: "00000000-0000-0000-0000-000000000001" }),
  );
}

main();
