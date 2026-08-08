export type ClientProject = {
  id: string;
  initials: string;
  name: string;
  description: string;
  progress: number;
  href: string;
};

export type ClientDocument = {
  type: string;
  name: string;
  meta: string;
  href?: string;
};

export type ClientActivity = {
  title: string;
  meta: string;
  date: string;
  urgent?: boolean;
};

export type ClientTimelineEvent = {
  title: string;
  type: string;
  date: string;
};

export type ClientQuote = {
  name: string;
  amount: string;
  status: string;
  date: string;
};

export type ClientDetail = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  city: string;
  phone: string;
  email: string;
  lastContact: string;
  clientSince: string;
  activeProject: string;
  notes: string;
  kpis: {
    activeProjects: { value: number; detail: string };
    documents: { value: number; detail: string };
    openActivities: { value: number; detail: string };
    lastContact: { value: string; detail: string };
  };
  projects: ClientProject[];
  documents: ClientDocument[];
  activities: ClientActivity[];
  timeline: ClientTimelineEvent[];
  quotes: ClientQuote[];
};

export type ClientListItem = {
  id: string;
  slug: string;
  name: string;
  city: string;
  activeProject: string;
  lastContact: string;
};

export type ProjectListItem = {
  slug: string;
  name: string;
  client: string;
  city: string;
  status: string;
  progress: number;
  due: string;
  docs: number;
  tasks: number;
  team: number;
  href: string;
};

export type TaskListItem = {
  id: string;
  title: string;
  project: string;
  due: string;
  priority: string;
  assignee: string;
  note: string;
};

export type DocumentListItem = {
  id: string;
  slug: string | null;
  name: string;
  project: string;
  type: string;
  updated: string;
  version: string;
  author: string;
  size: string;
};

export type TeamMemberItem = {
  id: string;
  initials: string;
  name: string;
  role: string;
  city: string;
  projects: number;
  tasks: number;
  status: string;
  href: string;
  workload: number;
};

export type CalendarEventItem = {
  id: string;
  title: string;
  startsAt: string;
  colorClass: string;
  dayIndex: number;
  top: number;
  timeLabel: string;
};

export type WorkspaceData = {
  greeting: string;
  dateLabel: string;
  metrics: {
    activeProjects: { value: number; detail: string };
    openTasks: { value: number; detail: string };
    pendingDocs: { value: number; detail: string };
    weekDeadlines: { value: number; detail: string };
  };
  recentProjects: Array<{
    name: string;
    client: string;
    status: string;
    progress: number;
    due: string;
    href: string;
  }>;
  todayTasks: Array<{
    label: string;
    meta: string;
    priority: string;
  }>;
  agenda: Array<{ day: string; date: string; active?: boolean; time?: string; label?: string; muted?: boolean }>;
  timeline: Array<{ title: string; subtitle: string; time: string }>;
};

export type ProjectDetail = {
  slug: string;
  name: string;
  status: string;
  clientName: string;
  location: string;
  description: string;
  progress: number;
  dueDate: string;
  dueDaysLabel: string;
  openTasks: number;
  urgentTasks: number;
  docsCount: number;
  pendingDocs: number;
  brief: string;
  focusTasks: Array<{ title: string; meta: string; urgent?: boolean }>;
  documents: Array<{ type: string; name: string; meta: string; href?: string }>;
  timeline: Array<{ title: string; subtitle: string; time: string }>;
  phases: Array<[string, number]>;
};
