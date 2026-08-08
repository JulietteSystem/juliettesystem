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
  clients as staticClients,
  getClientById as getStaticClientById,
} from "@/app/data/clients";
import { formatLongDate, formatRelativeDate, getInitials } from "@/lib/db/format";

export function isDemoFallbackEnabled(): boolean {
  return !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

export function getDemoClients(): ClientListItem[] {
  return staticClients.map((client) => ({
    id: client.id,
    slug: client.id,
    name: client.name,
    city: client.city,
    activeProject: client.activeProject,
    lastContact: client.lastContact,
  }));
}

export function getDemoClientDetail(slug: string): ClientDetail | null {
  const client = getStaticClientById(slug);
  if (!client) return null;
  return {
    ...client,
    slug: client.id,
  };
}

export function getDemoProjects(): ProjectListItem[] {
  return [
    { slug: "villa-aurora", name: "Villa Aurora", client: "Elena Rossi", city: "Firenze", status: "In corso", progress: 72, due: "18 agosto", docs: 18, tasks: 24, team: 4, href: "/progetti/villa-aurora" },
    { slug: "casa-livia", name: "Casa Livia", client: "Famiglia Bianchi", city: "Lucca", status: "Revisione", progress: 48, due: "22 agosto", docs: 12, tasks: 17, team: 3, href: "/progetti/casa-livia" },
    { slug: "studio-n12", name: "Studio N12", client: "Neri Design", city: "Prato", status: "In attesa", progress: 31, due: "29 agosto", docs: 9, tasks: 11, team: 5, href: "/progetti/studio-n12" },
    { slug: "residenza-olmo", name: "Residenza Olmo", client: "Immobiliare Verde", city: "Siena", status: "In corso", progress: 61, due: "6 settembre", docs: 26, tasks: 32, team: 6, href: "/progetti/residenza-olmo" },
    { slug: "loft-27", name: "Loft 27", client: "Marco Guidi", city: "Pisa", status: "Concept", progress: 18, due: "18 settembre", docs: 7, tasks: 9, team: 2, href: "/progetti/loft-27" },
    { slug: "casa-duna", name: "Casa Duna", client: "Sara Conti", city: "Livorno", status: "Concluso", progress: 100, due: "30 luglio", docs: 34, tasks: 41, team: 4, href: "/progetti/casa-duna" },
  ];
}

export function getDemoProjectDetail(slug: string): ProjectDetail | null {
  if (slug !== "villa-aurora") {
    const project = getDemoProjects().find((item) => item.slug === slug);
    if (!project) return null;
    return {
      slug: project.slug,
      name: project.name,
      status: project.status,
      clientName: project.client,
      location: project.city,
      description: project.name,
      progress: project.progress,
      dueDate: project.due,
      dueDaysLabel: "—",
      openTasks: project.tasks,
      urgentTasks: 1,
      docsCount: project.docs,
      pendingDocs: 1,
      brief: `${project.name} — aggiornamento in corso.`,
      focusTasks: [],
      documents: [],
      timeline: [],
      phases: [["Incarico", 100], ["Concept", project.progress], ["Consegna", 0]],
    };
  }

  return {
    slug: "villa-aurora",
    name: "Villa Aurora",
    status: "In corso",
    clientName: "Elena Rossi",
    location: "Firenze",
    description: "Ristrutturazione completa",
    progress: 72,
    dueDate: "18 agosto",
    dueDaysLabel: "10 giorni",
    openTasks: 8,
    urgentTasks: 3,
    docsCount: 18,
    pendingDocs: 3,
    brief: "Il cliente ha approvato il render della cucina. Restano 3 attività urgenti e domani è previsto il sopralluogo impianti.",
    focusTasks: [
      { title: "Conferma finiture bagno", meta: "Entro oggi", urgent: true },
      { title: "Invia revisione tavole", meta: "Domani · ore 10:00" },
      { title: "Carica verbale impianti", meta: "12 agosto" },
    ],
    documents: [
      { type: "PDF", name: "Capitolato serramenti.pdf", meta: "18 min fa · Giulia", href: "/documenti/capitolato-serramenti" },
      { type: "DWG", name: "Tavola A12 - Cucina.dwg", meta: "Oggi · Andrea" },
      { type: "JPG", name: "Render cucina v3.jpg", meta: "Oggi · Cliente approvato" },
    ],
    timeline: [
      { title: "Render cucina approvato", subtitle: "Cliente Elena Rossi", time: "22 min fa" },
      { title: "Computo aggiornato", subtitle: "Andrea · +3 lavorazioni", time: "1 ora fa" },
      { title: "Nuova nota sopralluogo", subtitle: "Impianto elettrico", time: "3 ore fa" },
    ],
    phases: [["Incarico", 100], ["Rilievo", 100], ["Concept", 100], ["Esecutivo", 72], ["Cantiere", 18], ["Consegna", 0]],
  };
}

export function getDemoTasks(): TaskListItem[] {
  return [
    { id: "1", title: "Conferma finiture bagno", project: "Villa Aurora", due: "Oggi", priority: "Alta", assignee: "Giulia Nicolini", note: "Confermare con il cliente finitura rubinetteria e colore mobile lavabo prima dell'ordine." },
    { id: "2", title: "Invia revisione tavole esecutive", project: "Villa Aurora", due: "Domani", priority: "Alta", assignee: "Andrea Rinaldi", note: "Preparare PDF revisione A12-A18 e inviare al team impianti." },
    { id: "3", title: "Campioni materiali cucina", project: "Casa Livia", due: "11 ago", priority: "Media", assignee: "Sara Bianchi", note: "Verificare campioni top, frontali e maniglie." },
    { id: "4", title: "Verbale sopralluogo", project: "Studio N12", due: "12 ago", priority: "Media", assignee: "Giulia Nicolini", note: "Chiudere verbale e allegare fotografie." },
    { id: "5", title: "Richiesta preventivo serramenti", project: "Residenza Olmo", due: "14 ago", priority: "Bassa", assignee: "Luca Moretti", note: "Inviare abaco serramenti aggiornato a due fornitori." },
  ];
}

export function getDemoDocuments(): DocumentListItem[] {
  return [
    { id: "1", slug: "capitolato-serramenti", name: "Capitolato serramenti.pdf", project: "Villa Aurora", type: "PDF", updated: "Oggi, 18:42", version: "v5", author: "Giulia Nicolini", size: "4,2 MB" },
    { id: "2", slug: null, name: "Tavola A12 - Cucina.dwg", project: "Villa Aurora", type: "DWG", updated: "Oggi, 17:20", version: "v12", author: "Andrea Rinaldi", size: "12,8 MB" },
    { id: "3", slug: null, name: "Render cucina v3.jpg", project: "Villa Aurora", type: "JPG", updated: "Oggi, 15:08", version: "v3", author: "Sara Bianchi", size: "8,7 MB" },
    { id: "4", slug: null, name: "Computo revisione 04.xlsx", project: "Casa Livia", type: "XLSX", updated: "Ieri", version: "v4", author: "Giulia Nicolini", size: "1,1 MB" },
    { id: "5", slug: null, name: "Verbale sopralluogo 07.pdf", project: "Studio N12", type: "PDF", updated: "Ieri", version: "v7", author: "Luca Moretti", size: "2,6 MB" },
  ];
}

export function getDemoTeam(): TeamMemberItem[] {
  return [
    { id: "1", initials: "GN", name: "Giulia Nicolini", role: "Amministratore", city: "Firenze", projects: 6, tasks: 14, status: "Disponibile", href: "/team/giulia-nicolini", workload: 68 },
    { id: "2", initials: "AR", name: "Andrea Rinaldi", role: "Project Manager", city: "Prato", projects: 4, tasks: 11, status: "In sopralluogo", href: "/team", workload: 81 },
    { id: "3", initials: "SB", name: "Sara Bianchi", role: "Interior Designer", city: "Lucca", projects: 3, tasks: 9, status: "Disponibile", href: "/team", workload: 54 },
    { id: "4", initials: "LM", name: "Luca Moretti", role: "Tecnico di cantiere", city: "Siena", projects: 5, tasks: 17, status: "In cantiere", href: "/team", workload: 74 },
  ];
}

export function getDemoCalendarEvents(): CalendarEventItem[] {
  return [
    { id: "1", title: "Riunione Villa Aurora", startsAt: "2026-08-10T09:30:00", colorClass: "roseEvent", dayIndex: 0, top: 80, timeLabel: "09:30" },
    { id: "2", title: "Sopralluogo Casa Livia", startsAt: "2026-08-11T14:00:00", colorClass: "sandEvent", dayIndex: 1, top: 180, timeLabel: "14:00" },
    { id: "3", title: "Consegna tavole", startsAt: "2026-08-13T11:30:00", colorClass: "charcoalEvent", dayIndex: 3, top: 120, timeLabel: "11:30" },
  ];
}

export function getDemoWorkspace(): WorkspaceData {
  return {
    greeting: "Buonasera, Giulia.",
    dateLabel: "Sabato 8 agosto",
    metrics: {
      activeProjects: { value: 12, detail: "+2 questo mese" },
      openTasks: { value: 8, detail: "3 ad alta priorità" },
      pendingDocs: { value: 3, detail: "1 ricevuto oggi" },
      weekDeadlines: { value: 5, detail: "Prossima: 11 agosto" },
    },
    recentProjects: [
      { name: "Villa Aurora", client: "Rossi", status: "In corso", progress: 72, due: "18 ago", href: "/progetti/villa-aurora" },
      { name: "Casa Livia", client: "Bianchi", status: "Revisione", progress: 48, due: "22 ago", href: "/progetti/casa-livia" },
      { name: "Studio N12", client: "Neri", status: "In attesa", progress: 31, due: "29 ago", href: "/progetti/studio-n12" },
    ],
    todayTasks: [
      { label: "Inviare revisione tavole esecutive", meta: "Villa Aurora · Oggi", priority: "Alta" },
      { label: "Confermare campioni materiali", meta: "Casa Livia · 11:30", priority: "Media" },
      { label: "Caricare verbale sopralluogo", meta: "Studio N12 · 16:00", priority: "Media" },
    ],
    agenda: [
      { day: "LUN", date: "10", time: "09:30", label: "Riunione Villa Aurora" },
      { day: "MAR", date: "11", active: true, time: "14:00", label: "Sopralluogo Casa Livia" },
      { day: "MER", date: "12", muted: true },
    ],
    timeline: [
      { title: "Nuovo documento caricato", subtitle: "Capitolato serramenti · Villa Aurora", time: "18 min fa" },
      { title: "Attività completata", subtitle: "Revisione computo metrico", time: "1 ora fa" },
      { title: "Commento del cliente", subtitle: "Casa Livia · Moodboard cucina", time: "2 ore fa" },
    ],
  };
}

export function getDemoSearchItems() {
  return [
    { label: "Villa Aurora", meta: "Progetto · Firenze", href: "/progetti/villa-aurora", type: "Progetto" },
    { label: "Elena Rossi", meta: "Cliente · Villa Aurora", href: "/clienti/elena-rossi", type: "Cliente" },
    { label: "Capitolato serramenti.pdf", meta: "Documento · Villa Aurora", href: "/documenti/capitolato-serramenti", type: "Documento" },
    { label: "Conferma finiture bagno", meta: "Attività · Oggi", href: "/attivita", type: "Attività" },
    { label: "Giulia Nicolini", meta: "Team · Amministratore", href: "/team/giulia-nicolini", type: "Team" },
    { label: "Sopralluogo Casa Livia", meta: "Calendario · 11 agosto", href: "/calendario", type: "Evento" },
  ];
}

export function getDemoClientSlugs(): string[] {
  return staticClients.map((client) => client.id);
}

export { getInitials, formatRelativeDate, formatLongDate };
