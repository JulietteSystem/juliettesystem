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
const projectRef = new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split(".")[0];
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function main() {
  const unauth = await fetch("http://localhost:3000/workspace", { redirect: "manual" });
  console.log("WORKSPACE_UNAUTH", unauth.status, unauth.headers.get("location"));

  const signIn = await supabase.auth.signInWithPassword({
    email: env.SUPABASE_TEST_USER_EMAIL,
    password: env.SUPABASE_TEST_USER_PASSWORD,
  });
  if (signIn.error) throw new Error(signIn.error.message);

  const session = signIn.data.session;
  const cookieValue = encodeURIComponent(
    JSON.stringify({
      access_token: session.access_token,
      refresh_token: session.refresh_token,
      expires_at: session.expires_at,
      expires_in: session.expires_in,
      token_type: session.token_type,
      user: session.user,
    }),
  );
  const cookieName = `sb-${projectRef}-auth-token`;
  const authRes = await fetch("http://localhost:3000/workspace", {
    redirect: "manual",
    headers: { Cookie: `${cookieName}=${cookieValue}` },
  });
  console.log("WORKSPACE_AUTH", authRes.status, authRes.headers.get("location") ?? "ok");
  const body = await authRes.text();
  console.log("WORKSPACE_HAS_DATA", body.includes("Villa Aurora") ? "yes" : "no");
  console.log("WORKSPACE_HAS_GREETING", body.includes("Buon") ? "yes" : "no");
}

main().catch((err) => {
  console.error("FAILED", err.message);
  process.exit(1);
});
