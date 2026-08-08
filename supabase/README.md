# JulietteSystem — Supabase setup

## 1. Create a Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and create a new project.
2. Copy **Project URL** and **anon public** key from **Settings → API**.

## 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## 3. Apply database schema

Open **SQL Editor** in the Supabase dashboard and run the contents of:

```
supabase/migrations/001_initial_schema.sql
```

Or, with the [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

## 4. Create a test user

In Supabase Dashboard → **Authentication → Users → Add user**, create a user with email/password.

## 5. Run the app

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
| Data queries | `lib/db/queries.ts` | Typed Supabase queries (ready for pages) |
| Route protection | `middleware.ts` | Redirects unauthenticated users to `/login` |

## Database tables

- **profiles** — user profile (auto-created on signup)
- **clients** — clienti per utente
- **projects** — progetti collegati a clienti
- **activities** — attività con scadenze
- **documents** — documenti collegati a progetti/clienti

All tables use Row Level Security: each user sees only their own data.
