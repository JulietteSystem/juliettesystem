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

async function main() {
  const checks = [
    ["projects.due_date", () => supabase.from("projects").select("due_date").limit(1)],
    ["documents.slug", () => supabase.from("documents").select("slug").limit(1)],
    ["activities.assignee_name", () => supabase.from("activities").select("assignee_name").limit(1)],
    ["estimate_items", () => supabase.from("estimate_items").select("id").limit(1)],
    ["materials", () => supabase.from("materials").select("id").limit(1)],
    ["project_timeline_events", () => supabase.from("project_timeline_events").select("id").limit(1)],
  ];

  for (const [name, fn] of checks) {
    const { error } = await fn();
    console.log("SCHEMA", name, error?.message ?? "ok");
  }

  const email = "giulia@juliettesystem.dev";
  const password = "JulietteDemo2026!";

  const signIn = await supabase.auth.signInWithPassword({ email, password });
  if (signIn.error) {
    console.log("SIGNIN", signIn.error.message);
    const signUp = await supabase.auth.signUp({ email, password, options: { data: { full_name: "Giulia Nicolini" } } });
    console.log("SIGNUP", signUp.error?.message ?? "ok", signUp.data.user?.id ?? "no_id", signUp.data.session ? "session" : "no_session");
  } else {
    console.log("SIGNIN", "ok", signIn.data.user?.id);
  }

  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id;
  console.log("SESSION", userId ?? "none");

  if (userId) {
    const seed = await supabase.rpc("seed_demo_data", { p_user_id: userId });
    console.log("SEED", seed.error?.message ?? "ok");
    const { count: clients } = await supabase.from("clients").select("*", { count: "exact", head: true });
    console.log("CLIENTS_AFTER_SEED", clients);
  }
}

main().catch((err) => {
  console.error("FATAL", err.message);
  process.exit(1);
});
