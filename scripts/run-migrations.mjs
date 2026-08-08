import { readFileSync } from "fs";
import { join } from "path";
import pg from "pg";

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
const password = encodeURIComponent(env.SUPABASE_DB_PASSWORD);
const connectionString = `postgresql://postgres:${password}@db.${projectRef}.supabase.co:5432/postgres`;

async function main() {
  const files = process.argv.slice(2);
  if (!files.length) throw new Error("Pass migration filenames");

  const client = new pg.Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();
  console.log("DB_CONNECTED");

  for (const file of files) {
    const sql = readFileSync(join("supabase", "migrations", file), "utf8");
    console.log("MIGRATION", file, "...");
    await client.query(sql);
    console.log("MIGRATION", file, "ok");
  }

  await client.end();
}

main().catch((err) => {
  console.error("FAILED", err.message);
  process.exit(1);
});
