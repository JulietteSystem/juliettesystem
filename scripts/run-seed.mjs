import { readFileSync } from "fs";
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
  const client = new pg.Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();

  const email = env.SUPABASE_TEST_USER_EMAIL;
  const userRes = await client.query("select id from auth.users where email = $1 limit 1", [email]);
  const userId = userRes.rows[0]?.id;
  if (!userId) throw new Error(`Test user not found: ${email}`);

  await client.query("select public.seed_demo_data($1::uuid)", [userId]);
  console.log("SEED_OK", userId);

  const counts = await client.query(`
    select 'clients' as t, count(*)::int as c from public.clients
    union all select 'projects', count(*)::int from public.projects
    union all select 'activities', count(*)::int from public.activities
    union all select 'documents', count(*)::int from public.documents
    union all select 'estimates', count(*)::int from public.estimates
  `);
  console.log("COUNTS", counts.rows);

  const rls = await client.query(`
    select tablename, rowsecurity
    from pg_tables t
    join pg_class c on c.relname = t.tablename
    join pg_namespace n on n.oid = c.relnamespace and n.nspname = t.schemaname
    where t.schemaname = 'public'
    order by tablename
  `);
  console.log("RLS", rls.rows.filter((r) => r.rowsecurity).map((r) => r.tablename).join(", "));

  await client.end();
}

main().catch((err) => {
  console.error("FAILED", err.message);
  process.exit(1);
});
