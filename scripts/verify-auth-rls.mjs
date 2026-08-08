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
  const email = env.SUPABASE_TEST_USER_EMAIL;
  const password = env.SUPABASE_TEST_USER_PASSWORD;

  const signIn = await supabase.auth.signInWithPassword({ email, password });
  if (signIn.error) throw new Error(`SIGNIN: ${signIn.error.message}`);
  console.log("SIGNIN_OK", signIn.data.user.id);

  const { data: clients, error: clientsError } = await supabase.from("clients").select("slug,name").limit(5);
  console.log("RLS_CLIENTS", clientsError?.message ?? "ok", clients?.length ?? 0);

  const { data: projects, error: projectsError } = await supabase.from("projects").select("slug,name").limit(5);
  console.log("RLS_PROJECTS", projectsError?.message ?? "ok", projects?.length ?? 0);

  const { count: foreignCount, error: foreignError } = await supabase
    .from("clients")
    .select("*", { count: "exact", head: true })
    .neq("user_id", signIn.data.user.id);
  console.log("RLS_FOREIGN_CHECK", foreignError?.message ?? "ok", "foreign=", foreignCount ?? 0);

  await supabase.auth.signOut();
  console.log("SIGNOUT_OK");
}

main().catch((err) => {
  console.error("FAILED", err.message);
  process.exit(1);
});
