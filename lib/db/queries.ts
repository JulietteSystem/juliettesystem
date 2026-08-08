import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/env";
import type {
  Activity,
  CalendarEvent,
  Document,
  Estimate,
  Profile,
  Project,
  ProjectMember,
  ProjectTimelineEvent,
} from "@/lib/database.types";
import type {
  CalendarEventItem,
  ClientDetail,
  ClientListItem,
  DocumentListItem,
  ProjectDetail,
  ProjectListItem,
  TaskListItem,
  TeamMemberItem,
  WorkspaceData,
} from "@/lib/db/types";
import {
  daysUntil,
  formatCurrency,
  formatDateTimeShort,
  formatDueLabel,
  formatGreeting,
  formatLongDate,
  formatMonthYear,
  formatRelativeDate,
  formatTodayChip,
  getInitials,
  priorityLabel,
} from "@/lib/db/format";
import {
  getDemoCalendarEvents,
  getDemoClientDetail,
  getDemoClients,
  getDemoDocuments,
  getDemoProjectDetail,
  getDemoProjects,
  getDemoTasks,
  getDemoTeam,
  getDemoWorkspace,
  isDemoFallbackEnabled,
} from "@/lib/db/demo-fallback";

async function getSupabase() {
  if (!hasSupabaseEnv()) return null;
  try {
    return await createClient();
  } catch {
    return null;
  }
}

async function getCurrentUserId(): Promise<string | null> {
  const supabase = await getSupabase();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.id ?? null;
}

export async function getSessionProfile(): Promise<Profile | null> {
  const supabase = await getSupabase();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return data;
}

export async function getClientsList(): Promise<ClientListItem[]> {
  if (isDemoFallbackEnabled()) return getDemoClients();
  const supabase = await getSupabase();
  if (!supabase) return getDemoClients();

  const { data, error } = await supabase.from("clients").select("*").order("name");
  if (error || !data?.length) return getDemoClients();

  return data.map((client) => ({
    id: client.id,
    slug: client.slug,
    name: client.name,
    city: client.city ?? "—",
    activeProject: client.active_project ?? "—",
    lastContact: formatRelativeDate(client.last_contact_at),
  }));
}

export async function getClientDetailBySlug(slug: string): Promise<ClientDetail | null> {
  if (isDemoFallbackEnabled()) return getDemoClientDetail(slug);
  const supabase = await getSupabase();
  if (!supabase) return getDemoClientDetail(slug);

  const { data: client, error } = await supabase.from("clients").select("*").eq("slug", slug).maybeSingle();
  if (error || !client) return getDemoClientDetail(slug);

  const [projectsRes, docsRes, activitiesRes, estimatesRes, timelineRes] = await Promise.all([
    supabase.from("projects").select("*").eq("client_id", client.id).order("name"),
    supabase.from("documents").select("*").eq("client_id", client.id).order("updated_at", { ascending: false }),
    supabase.from("activities").select("*").eq("client_id", client.id).eq("status", "open").order("due_date"),
    supabase.from("estimates").select("*").eq("client_id", client.id).order("issued_at", { ascending: false }),
    supabase.from("project_timeline_events").select("*").eq("client_id", client.id).order("occurred_at", { ascending: false }),
  ]);

  const projects = (projectsRes.data ?? []) as Project[];
  const documents = (docsRes.data ?? []) as Document[];
  const activities = (activitiesRes.data ?? []) as Activity[];
  const estimates = (estimatesRes.data ?? []) as Estimate[];
  const timeline = (timelineRes.data ?? []) as ProjectTimelineEvent[];

  const activeProjects = projects.filter((p) => p.status !== "Concluso");
  const urgentActivities = activities.filter((a) => a.priority === "high");

  return {
    id: client.id,
    slug: client.slug,
    name: client.name,
    subtitle: client.subtitle ?? "",
    city: client.city ?? "",
    phone: client.phone ?? "",
    email: client.email ?? "",
    lastContact: formatRelativeDate(client.last_contact_at),
    clientSince: client.client_since ?? "",
    activeProject: client.active_project ?? "",
    notes: client.notes ?? "",
    kpis: {
      activeProjects: {
        value: activeProjects.length,
        detail: activeProjects[0] ? `${activeProjects[0].name} in corso` : "Nessun progetto attivo",
      },
      documents: {
        value: documents.length,
        detail: `${documents.filter((d) => d.status !== "approved").length} da approvare`,
      },
      openActivities: {
        value: activities.length,
        detail: `${urgentActivities.length} prioritarie`,
      },
      lastContact: {
        value: formatRelativeDate(client.last_contact_at),
        detail: timeline[0]?.title ?? "—",
      },
    },
    projects: projects.map((project) => ({
      id: project.slug,
      initials: getInitials(project.name),
      name: project.name,
      description: project.description ?? "",
      progress: project.progress,
      href: `/progetti/${project.slug}`,
    })),
    documents: documents.map((doc) => ({
      type: doc.file_type ?? "FILE",
      name: doc.name,
      meta: doc.meta ?? formatRelativeDate(doc.updated_at),
      href: doc.slug ? `/documenti/${doc.slug}` : undefined,
    })),
    activities: activities.map((activity) => ({
      title: activity.title,
      meta: activity.project_name ?? activity.description ?? "",
      date: formatDueLabel(activity.due_date),
      urgent: activity.priority === "high",
    })),
    timeline: timeline.map((event) => ({
      title: event.title,
      type: event.event_type,
      date: formatRelativeDate(event.occurred_at),
    })),
    quotes: estimates.map((estimate) => ({
      name: estimate.name,
      amount: formatCurrency(estimate.total_amount),
      status: estimate.status,
      date: formatMonthYear(estimate.issued_at),
    })),
  };
}

export async function getAllClientSlugs(): Promise<string[]> {
  if (isDemoFallbackEnabled()) {
    const { getDemoClientSlugs } = await import("@/lib/db/demo-fallback");
    return getDemoClientSlugs();
  }
  const supabase = await getSupabase();
  if (!supabase) {
    const { getDemoClientSlugs } = await import("@/lib/db/demo-fallback");
    return getDemoClientSlugs();
  }
  const { data } = await supabase.from("clients").select("slug");
  return data?.map((row) => row.slug) ?? [];
}

export async function getProjectsList(): Promise<ProjectListItem[]> {
  if (isDemoFallbackEnabled()) return getDemoProjects();
  const supabase = await getSupabase();
  if (!supabase) return getDemoProjects();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error || !projects?.length) return getDemoProjects();

  const clientIds = projects.map((p) => p.client_id).filter(Boolean) as string[];
  const { data: clientRows } = clientIds.length
    ? await supabase.from("clients").select("id, name").in("id", clientIds)
    : { data: [] as { id: string; name: string }[] };
  const clientMap = new Map((clientRows ?? []).map((c) => [c.id, c.name]));

  return projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    client: project.client_id ? clientMap.get(project.client_id) ?? "—" : "—",
    city: project.location ?? "—",
    status: project.status,
    progress: project.progress,
    due: formatLongDate(project.due_date),
    docs: project.docs_count ?? 0,
    tasks: project.tasks_count ?? 0,
    team: project.team_count ?? 1,
    href: `/progetti/${project.slug}`,
  }));
}

export async function getProjectDetail(slug: string): Promise<ProjectDetail | null> {
  if (isDemoFallbackEnabled()) return getDemoProjectDetail(slug);
  const supabase = await getSupabase();
  if (!supabase) return getDemoProjectDetail(slug);

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !project) return getDemoProjectDetail(slug);

  let clientName = "—";
  if (project.client_id) {
    const { data: client } = await supabase
      .from("clients")
      .select("name")
      .eq("id", project.client_id)
      .maybeSingle();
    clientName = client?.name ?? "—";
  }

  const [activitiesRes, documentsRes, timelineRes] = await Promise.all([
    supabase.from("activities").select("*").eq("project_id", project.id).eq("status", "open").order("due_date").limit(5),
    supabase.from("documents").select("*").eq("project_id", project.id).order("updated_at", { ascending: false }).limit(5),
    supabase.from("project_timeline_events").select("*").eq("project_id", project.id).order("occurred_at", { ascending: false }).limit(5),
  ]);

  const activities = (activitiesRes.data ?? []) as Activity[];
  const documents = (documentsRes.data ?? []) as Document[];
  const timeline = (timelineRes.data ?? []) as ProjectTimelineEvent[];
  const dueDays = daysUntil(project.due_date);

  return {
    slug: project.slug,
    name: project.name,
    status: project.status,
    clientName,
    location: project.location ?? "",
    description: project.description ?? "",
    progress: project.progress,
    dueDate: formatLongDate(project.due_date),
    dueDaysLabel: dueDays != null && dueDays >= 0 ? `${dueDays} giorni` : "—",
    openTasks: activities.length,
    urgentTasks: activities.filter((a) => a.priority === "high").length,
    docsCount: project.docs_count ?? documents.length,
    pendingDocs: documents.filter((d) => d.status !== "approved").length,
    brief: project.description ?? `${project.name} procede al ${project.progress}%.`,
    focusTasks: activities.map((activity) => ({
      title: activity.title,
      meta: formatDueLabel(activity.due_date),
      urgent: activity.priority === "high",
    })),
    documents: documents.map((doc) => ({
      type: doc.file_type ?? "FILE",
      name: doc.name,
      meta: doc.meta ?? formatRelativeDate(doc.updated_at),
      href: doc.slug ? `/documenti/${doc.slug}` : undefined,
    })),
    timeline: timeline.map((event) => ({
      title: event.title,
      subtitle: event.event_type,
      time: formatRelativeDate(event.occurred_at),
    })),
    phases: [
      ["Incarico", 100],
      ["Rilievo", project.progress >= 20 ? 100 : project.progress * 5],
      ["Concept", project.progress >= 40 ? 100 : Math.max(project.progress, 0)],
      ["Esecutivo", Math.min(project.progress, 100)],
      ["Cantiere", Math.max(project.progress - 40, 0)],
      ["Consegna", project.progress >= 100 ? 100 : 0],
    ],
  };
}

export async function getTasksList(): Promise<TaskListItem[]> {
  if (isDemoFallbackEnabled()) return getDemoTasks();
  const supabase = await getSupabase();
  if (!supabase) return getDemoTasks();

  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("status", "open")
    .order("due_date", { ascending: true });

  if (error || !data?.length) return getDemoTasks();

  return data.map((task) => ({
    id: task.id,
    title: task.title,
    project: task.project_name ?? "—",
    due: formatDueLabel(task.due_date),
    priority: priorityLabel(task.priority),
    assignee: task.assignee_name ?? "—",
    note: task.description ?? "",
  }));
}

export async function getDocumentsList(): Promise<DocumentListItem[]> {
  if (isDemoFallbackEnabled()) return getDemoDocuments();
  const supabase = await getSupabase();
  if (!supabase) return getDemoDocuments();

  const { data: projectRows } = await supabase.from("projects").select("id, name");
  const projectNames = new Map((projectRows ?? []).map((p) => [p.id, p.name]));

  const { data: docs, error: docsError } = await supabase
    .from("documents")
    .select("*")
    .order("updated_at", { ascending: false });

  if (docsError || !docs?.length) return getDemoDocuments();

  return docs.map((doc) => ({
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    project: doc.project_id ? projectNames.get(doc.project_id) ?? "—" : "—",
    type: doc.file_type ?? "FILE",
    updated: formatDateTimeShort(doc.updated_at),
    version: doc.version ?? "v1",
    author: doc.author_name ?? "—",
    size: doc.file_size ?? "—",
  }));
}

export async function getTeamList(): Promise<TeamMemberItem[]> {
  if (isDemoFallbackEnabled()) return getDemoTeam();
  const supabase = await getSupabase();
  if (!supabase) return getDemoTeam();

  const { data: members, error } = await supabase
    .from("project_members")
    .select("*")
    .eq("status", "active");

  if (error || !members?.length) return getDemoTeam();

  const unique = new Map<string, ProjectMember>();
  for (const member of members as ProjectMember[]) {
    const key = member.user_id ?? member.display_name;
    if (!unique.has(key)) unique.set(key, member);
  }

  const roster = Array.from(unique.values());
  const { data: projects } = await supabase.from("projects").select("id, slug");
  const { data: activities } = await supabase.from("activities").select("assignee_name").eq("status", "open");

  return roster.map((member, index) => {
    const name = member.display_name;
    const slug = slugifyName(name);
    return {
      id: member.id,
      initials: member.initials ?? getInitials(name),
      name,
      role: member.role_title,
      city: member.city ?? "—",
      projects: projects?.length ?? 0,
      tasks: activities?.filter((a) => a.assignee_name === name).length ?? 0,
      status: member.presence_status,
      href: member.user_id ? `/team/${slug}` : "/team",
      workload: [68, 81, 54, 74][index % 4],
    };
  });
}

function slugifyName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export async function getCalendarEvents(): Promise<CalendarEventItem[]> {
  if (isDemoFallbackEnabled()) return getDemoCalendarEvents();
  const supabase = await getSupabase();
  if (!supabase) return getDemoCalendarEvents();

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  const { data, error } = await supabase
    .from("calendar_events")
    .select("*")
    .gte("starts_at", start.toISOString())
    .lte("starts_at", end.toISOString())
    .order("starts_at");

  if (error || !data?.length) return getDemoCalendarEvents();

  const weekStart = start.getTime();
  return (data as CalendarEvent[]).map((event) => {
    const starts = new Date(event.starts_at);
    const dayIndex = Math.floor((starts.getTime() - weekStart) / (1000 * 60 * 60 * 24));
    const hours = starts.getHours() + starts.getMinutes() / 60;
    return {
      id: event.id,
      title: event.title,
      startsAt: event.starts_at,
      colorClass: event.color_class ?? "roseEvent",
      dayIndex: Math.max(0, Math.min(4, dayIndex)),
      top: 40 + hours * 20,
      timeLabel: starts.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }),
    };
  });
}

export async function getWorkspaceData(): Promise<WorkspaceData> {
  if (isDemoFallbackEnabled()) return getDemoWorkspace();
  const supabase = await getSupabase();
  if (!supabase) return getDemoWorkspace();

  const profile = await getSessionProfile();
  const firstName = profile?.full_name?.split(" ")[0] ?? "Giulia";

  const [projectsRes, activitiesRes, documentsRes, eventsRes] = await Promise.all([
    supabase.from("projects").select("*").neq("status", "Concluso").order("updated_at", { ascending: false }),
    supabase.from("activities").select("*").eq("status", "open").order("due_date"),
    supabase.from("documents").select("*").neq("status", "approved"),
    supabase.from("calendar_events").select("*").gte("starts_at", new Date().toISOString()).order("starts_at").limit(5),
  ]);

  const projects = (projectsRes.data ?? []) as Project[];
  const activities = (activitiesRes.data ?? []) as Activity[];
  const documents = (documentsRes.data ?? []) as Document[];
  const events = (eventsRes.data ?? []) as CalendarEvent[];

  if (!projects.length && !activities.length) return getDemoWorkspace();

  const highPriority = activities.filter((a) => a.priority === "high");
  const weekEnd = new Date();
  weekEnd.setDate(weekEnd.getDate() + 7);
  const weekActivities = activities.filter((a) => a.due_date && new Date(a.due_date) <= weekEnd);

  const { data: clientRows } = await supabase.from("clients").select("id, name");
  const clientMap = new Map((clientRows ?? []).map((c) => [c.id, c.name]));

  return {
    greeting: `${formatGreeting()}, ${firstName}.`,
    dateLabel: formatTodayChip(),
    metrics: {
      activeProjects: { value: projects.length, detail: `${projects.filter((p) => p.status === "In corso").length} in corso` },
      openTasks: { value: activities.length, detail: `${highPriority.length} ad alta priorità` },
      pendingDocs: { value: documents.length, detail: documents[0] ? "1 in attesa" : "—" },
      weekDeadlines: { value: weekActivities.length, detail: weekActivities[0] ? `Prossima: ${formatLongDate(weekActivities[0].due_date)}` : "—" },
    },
    recentProjects: projects.slice(0, 3).map((project) => ({
      name: project.name,
      client: project.client_id ? (clientMap.get(project.client_id)?.split(" ")[0] ?? "—") : "—",
      status: project.status,
      progress: project.progress,
      due: formatShortDue(project.due_date),
      href: `/progetti/${project.slug}`,
    })),
    todayTasks: activities.slice(0, 3).map((task) => ({
      label: task.title,
      meta: `${task.project_name ?? "—"} · ${formatDueLabel(task.due_date)}`,
      priority: priorityLabel(task.priority),
    })),
    agenda: buildAgenda(events),
    timeline: [
      { title: "Nuovo documento caricato", subtitle: documents[0] ? `${documents[0].name}` : "—", time: documents[0] ? formatRelativeDate(documents[0].updated_at) : "—" },
      { title: "Attività in scadenza", subtitle: activities[0]?.title ?? "—", time: activities[0] ? formatDueLabel(activities[0].due_date) : "—" },
      { title: "Prossimo evento", subtitle: events[0]?.title ?? "—", time: events[0] ? formatLongDate(events[0].starts_at) : "—" },
    ],
  };
}

function formatShortDue(iso: string | null | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso.includes("T") ? iso : `${iso}T12:00:00`);
  const months = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  return `${date.getDate()} ${months[date.getMonth()]}`;
}

function buildAgenda(events: CalendarEvent[]): WorkspaceData["agenda"] {
  const days = ["LUN", "MAR", "MER", "GIO", "VEN"];
  const base = new Date();
  base.setDate(base.getDate() + 2);

  return days.slice(0, 3).map((day, index) => {
    const date = new Date(base);
    date.setDate(base.getDate() + index);
    const event = events[index];
    if (!event) {
      return { day, date: String(date.getDate()), muted: index === 2 };
    }
    const starts = new Date(event.starts_at);
    return {
      day,
      date: String(starts.getDate()),
      active: index === 1,
      time: starts.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }),
      label: event.title,
    };
  });
}

export async function getSearchItems() {
  if (isDemoFallbackEnabled()) {
    const { getDemoSearchItems } = await import("@/lib/db/demo-fallback");
    return getDemoSearchItems();
  }
  const supabase = await getSupabase();
  if (!supabase) {
    const { getDemoSearchItems } = await import("@/lib/db/demo-fallback");
    return getDemoSearchItems();
  }

  const [projects, clients, documents, activities] = await Promise.all([
    supabase.from("projects").select("name, slug, location").limit(10),
    supabase.from("clients").select("name, slug, active_project").limit(10),
    supabase.from("documents").select("name, slug, meta").limit(10),
    supabase.from("activities").select("title, due_date, project_name").limit(10),
  ]);

  const items = [
    ...(projects.data ?? []).map((p) => ({
      label: p.name,
      meta: `Progetto · ${p.location ?? "—"}`,
      href: `/progetti/${p.slug}`,
      type: "Progetto",
    })),
    ...(clients.data ?? []).map((c) => ({
      label: c.name,
      meta: `Cliente · ${c.active_project ?? "—"}`,
      href: `/clienti/${c.slug}`,
      type: "Cliente",
    })),
    ...(documents.data ?? []).map((d) => ({
      label: d.name,
      meta: d.meta ?? "Documento",
      href: d.slug ? `/documenti/${d.slug}` : "/documenti",
      type: "Documento",
    })),
    ...(activities.data ?? []).map((a) => ({
      label: a.title,
      meta: `Attività · ${formatDueLabel(a.due_date)}`,
      href: "/attivita",
      type: "Attività",
    })),
  ];

  if (!items.length) {
    const { getDemoSearchItems } = await import("@/lib/db/demo-fallback");
    return getDemoSearchItems();
  }

  return items;
}

export { getCurrentUserId };
