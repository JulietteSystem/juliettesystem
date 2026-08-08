-- JulietteSystem extended schema — team, calendar, materials, estimates, timeline
-- Requires 001_initial_schema.sql

-- ---------------------------------------------------------------------------
-- Helpers: project ownership (no dependency on project_members)
-- ---------------------------------------------------------------------------
create or replace function public.user_owns_project(p_project_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.projects p
    where p.id = p_project_id and p.user_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- Project members (team / workspace collaboration)
-- ---------------------------------------------------------------------------
create table if not exists public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid references auth.users (id) on delete cascade,
  invited_email text,
  display_name text not null,
  role_title text not null default 'Collaboratore',
  city text,
  initials text,
  presence_status text not null default 'Disponibile',
  status text not null default 'active' check (status in ('invited', 'active', 'removed')),
  invited_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (project_id, user_id),
  unique (project_id, invited_email)
);

create index if not exists project_members_project_id_idx on public.project_members (project_id);
create index if not exists project_members_user_id_idx on public.project_members (user_id);

create trigger project_members_set_updated_at
  before update on public.project_members
  for each row execute function public.set_updated_at();

-- Helpers depending on project_members
create or replace function public.user_is_project_member(p_project_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.project_members pm
    where pm.project_id = p_project_id
      and pm.user_id = auth.uid()
      and pm.status = 'active'
  );
$$;

create or replace function public.can_access_project(p_project_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.user_owns_project(p_project_id)
      or public.user_is_project_member(p_project_id);
$$;

create or replace function public.can_access_client(p_client_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.clients c
    where c.id = p_client_id and c.user_id = auth.uid()
  )
  or exists (
    select 1 from public.projects p
    where p.client_id = p_client_id
      and public.can_access_project(p.id)
  );
$$;

-- ---------------------------------------------------------------------------
-- Calendar events
-- ---------------------------------------------------------------------------
create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  client_id uuid references public.clients (id) on delete set null,
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  event_type text not null default 'meeting',
  color_class text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists calendar_events_user_id_idx on public.calendar_events (user_id);
create index if not exists calendar_events_starts_at_idx on public.calendar_events (starts_at);
create index if not exists calendar_events_project_id_idx on public.calendar_events (project_id);

create trigger calendar_events_set_updated_at
  before update on public.calendar_events
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Materials
-- ---------------------------------------------------------------------------
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid not null references public.projects (id) on delete cascade,
  name text not null,
  category text,
  supplier text,
  unit text,
  unit_price numeric(12, 2),
  quantity numeric(12, 3),
  status text not null default 'draft',
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists materials_project_id_idx on public.materials (project_id);
create index if not exists materials_user_id_idx on public.materials (user_id);

create trigger materials_set_updated_at
  before update on public.materials
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Estimates (preventivi)
-- ---------------------------------------------------------------------------
create table if not exists public.estimates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  client_id uuid references public.clients (id) on delete set null,
  name text not null,
  status text not null default 'draft',
  total_amount numeric(14, 2),
  currency text not null default 'EUR',
  valid_until date,
  issued_at date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists estimates_user_id_idx on public.estimates (user_id);
create index if not exists estimates_client_id_idx on public.estimates (client_id);
create index if not exists estimates_project_id_idx on public.estimates (project_id);

create trigger estimates_set_updated_at
  before update on public.estimates
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Estimate items
-- ---------------------------------------------------------------------------
create table if not exists public.estimate_items (
  id uuid primary key default gen_random_uuid(),
  estimate_id uuid not null references public.estimates (id) on delete cascade,
  description text not null,
  quantity numeric(12, 3) not null default 1,
  unit text,
  unit_price numeric(14, 2) not null default 0,
  amount numeric(14, 2) not null default 0,
  sort_order smallint not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists estimate_items_estimate_id_idx on public.estimate_items (estimate_id);

create trigger estimate_items_set_updated_at
  before update on public.estimate_items
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Project timeline events (cronologia)
-- ---------------------------------------------------------------------------
create table if not exists public.project_timeline_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.projects (id) on delete cascade,
  client_id uuid references public.clients (id) on delete cascade,
  title text not null,
  event_type text not null,
  occurred_at timestamptz not null default timezone('utc', now()),
  description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists project_timeline_events_project_id_idx on public.project_timeline_events (project_id);
create index if not exists project_timeline_events_client_id_idx on public.project_timeline_events (client_id);
create index if not exists project_timeline_events_occurred_at_idx on public.project_timeline_events (occurred_at);

create trigger project_timeline_events_set_updated_at
  before update on public.project_timeline_events
  for each row execute function public.set_updated_at();

-- Extend activities with assignee metadata (tasks)
alter table public.activities
  add column if not exists assignee_name text,
  add column if not exists project_name text;

-- Extend projects with delivery and summary fields
alter table public.projects
  add column if not exists due_date date,
  add column if not exists team_count smallint not null default 1,
  add column if not exists docs_count smallint not null default 0,
  add column if not exists tasks_count smallint not null default 0;

-- Extend documents with version/size metadata
alter table public.documents
  add column if not exists version text,
  add column if not exists author_name text,
  add column if not exists file_size text,
  add column if not exists slug text;

create unique index if not exists documents_user_slug_idx
  on public.documents (user_id, slug)
  where slug is not null;

-- ---------------------------------------------------------------------------
-- Row Level Security — new tables
-- ---------------------------------------------------------------------------
alter table public.project_members enable row level security;
alter table public.calendar_events enable row level security;
alter table public.materials enable row level security;
alter table public.estimates enable row level security;
alter table public.estimate_items enable row level security;
alter table public.project_timeline_events enable row level security;

-- Project members
create policy "Owners manage project members"
  on public.project_members for all
  using (public.user_owns_project(project_id))
  with check (public.user_owns_project(project_id));

create policy "Members view project roster"
  on public.project_members for select
  using (public.can_access_project(project_id));

-- Calendar events
create policy "Users manage own calendar events"
  on public.calendar_events for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Members view project calendar events"
  on public.calendar_events for select
  using (
    project_id is not null and public.can_access_project(project_id)
  );

-- Materials
create policy "Users manage own materials"
  on public.materials for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Members view project materials"
  on public.materials for select
  using (public.can_access_project(project_id));

-- Estimates
create policy "Users manage own estimates"
  on public.estimates for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Members view project estimates"
  on public.estimates for select
  using (
    project_id is not null and public.can_access_project(project_id)
  );

-- Estimate items (via estimate ownership)
create policy "Users manage estimate items"
  on public.estimate_items for all
  using (
    exists (
      select 1 from public.estimates e
      where e.id = estimate_id and e.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.estimates e
      where e.id = estimate_id and e.user_id = auth.uid()
    )
  );

create policy "Members view estimate items"
  on public.estimate_items for select
  using (
    exists (
      select 1 from public.estimates e
      where e.id = estimate_id
        and e.project_id is not null
        and public.can_access_project(e.project_id)
    )
  );

-- Timeline events
create policy "Users manage own timeline events"
  on public.project_timeline_events for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Members view project timeline"
  on public.project_timeline_events for select
  using (
    project_id is not null and public.can_access_project(project_id)
  );

create policy "Members view client timeline"
  on public.project_timeline_events for select
  using (
    client_id is not null and public.can_access_client(client_id)
  );

-- Members can read shared projects
create policy "Members view shared projects"
  on public.projects for select
  using (public.can_access_project(id));

-- Members can read related clients via projects
create policy "Members view shared clients"
  on public.clients for select
  using (public.can_access_client(id));

-- Members can read project activities/documents
create policy "Members view project activities"
  on public.activities for select
  using (
    project_id is not null and public.can_access_project(project_id)
  );

create policy "Members view project documents"
  on public.documents for select
  using (
    project_id is not null and public.can_access_project(project_id)
  );

-- Profiles: team can see co-members on shared projects
create policy "Users view co-member profiles"
  on public.profiles for select
  using (
    auth.uid() = id
    or exists (
      select 1
      from public.project_members pm1
      join public.project_members pm2 on pm1.project_id = pm2.project_id
      where pm1.user_id = auth.uid()
        and pm2.user_id = profiles.id
        and pm1.status = 'active'
        and pm2.status = 'active'
    )
    or exists (
      select 1
      from public.project_members pm
      join public.projects p on p.id = pm.project_id
      where pm.user_id = profiles.id
        and p.user_id = auth.uid()
        and pm.status = 'active'
    )
  );
