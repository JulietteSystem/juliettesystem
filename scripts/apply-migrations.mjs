import { readFileSync, readdirSync } from "fs";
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

const hosts = [
  `postgresql://postgres.${projectRef}:${password}@aws-0-eu-central-1.pooler.supabase.com:6543/postgres`,
  `postgresql://postgres.${projectRef}:${password}@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`,
  `postgresql://postgres:${password}@db.${projectRef}.supabase.co:5432/postgres`,
];

async function connect() {
  let lastError;
  for (const connectionString of hosts) {
    const client = new pg.Client({ connectionString, ssl: { rejectUnauthorized: false } });
    try {
      await client.connect();
      return client;
    } catch (error) {
      lastError = error;
      await client.end().catch(() => undefined);
    }
  }
  throw lastError;
}

async function main() {
  const client = await connect();
  console.log("DB_CONNECTED");

  const migrationDir = join("supabase", "migrations");
  const files = readdirSync(migrationDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = readFileSync(join(migrationDir, file), "utf8");
    console.log("MIGRATION", file, "...");
    await client.query(sql);
    console.log("MIGRATION", file, "ok");
  }

  const email = env.SUPABASE_TEST_USER_EMAIL;
  const userRes = await client.query("select id from auth.users where email = $1 limit 1", [email]);
  const userId = userRes.rows[0]?.id;
  if (!userId) {
    throw new Error(`Test user not found: ${email}`);
  }
  console.log("TEST_USER", userId);

  await client.query("select public.seed_demo_data($1::uuid)", [userId]);
  console.log("SEED_OK");

  const counts = await client.query(`
    select 'clients' as t, count(*)::int as c from public.clients
    union all select 'projects', count(*)::int from public.projects
    union all select 'activities', count(*)::int from public.activities
    union all select 'documents', count(*)::int from public.documents
  `);
  console.log("COUNTS", counts.rows);

  await client.end();
}

main().catch((err) => {
  console.error("FAILED", err.message);
  process.exit(1);
});
