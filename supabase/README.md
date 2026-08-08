# JulietteSystem — Supabase setup

## 1. Create a Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and create a new project.
2. Copy **Project URL** and **anon public** key from **Settings → API**.

## 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 3. Apply database migrations (in order)

Open **SQL Editor** in the Supabase dashboard and run:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_extended_schema.sql`
3. `supabase/migrations/003_demo_seed.sql`

Or with the [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

## 4. Create a test user

In Supabase Dashboard → **Authentication → Users → Add user**, create a user with email/password.

## 5. Seed demo data

In SQL Editor (while logged in as that user, or passing the UUID explicitly):

```sql
select public.seed_demo_data('<your-auth-user-uuid>');
```

This populates clients, projects, activities, documents, calendar events, estimates, materials and team roster with the same names visible in the approved UI.

## 6. Run the app

```bash
npm run dev
```

- Public landing: `http://localhost:3000/`
- Login: `http://localhost:3000/login`
- Protected workspace: `http://localhost:3000/workspace`

## Architecture

| Layer | Path | Role |
|-------|------|------|
| Browser client | `lib/supabase/client.ts` | Client Components |
| Server client | `lib/supabase/server.ts` | Server Actions, RSC, Route Handlers |
| Middleware | `lib/supabase/middleware.ts` | Session refresh |
| Auth actions | `lib/auth/actions.ts` | Login, logout, session helpers |
| Data queries | `lib/db/queries.ts` | Typed Supabase reads with demo fallback |
| Data actions | `lib/db/actions.ts` | Create/update via Server Actions |
| Route protection | `middleware.ts` | Redirects unauthenticated users to `/login` |

## Database tables

- **profiles** — user profile (auto-created on signup)
- **clients** — clienti per workspace
- **projects** — progetti collegati a clienti
- **project_members** — team e inviti per progetto
- **activities** — attività/task con scadenze
- **documents** — metadati documenti
- **calendar_events** — eventi calendario
- **materials** — materiali di progetto
- **estimates** / **estimate_items** — preventivi
- **project_timeline_events** — cronologia cliente/progetto

All tables use Row Level Security. The anon key is used in browser and server; never expose the service role key client-side.

Without env vars configured, the app falls back to static demo data so local UI development still works.
