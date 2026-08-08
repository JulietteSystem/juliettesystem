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

export type Client = {
  id: string;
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

export const clients: Client[] = [
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    subtitle: "Cliente privato · Ristrutturazione residenziale",
    city: "Firenze",
    phone: "+39 333 421 7830",
    email: "elena.rossi@example.it",
    lastContact: "2 giorni fa",
    clientSince: "2025",
    activeProject: "Villa Aurora",
    notes:
      "Preferisce comunicazioni via email nel pomeriggio. Attenta alle finiture naturali e ai tempi di consegna. Ha approvato il render cucina — attende revisione bagno master.",
    kpis: {
      activeProjects: { value: 1, detail: "Villa Aurora in corso" },
      documents: { value: 18, detail: "3 da approvare" },
      openActivities: { value: 8, detail: "3 prioritarie" },
      lastContact: { value: "2 giorni fa", detail: "Render cucina approvato" },
    },
    projects: [
      {
        id: "villa-aurora",
        initials: "VA",
        name: "Villa Aurora",
        description: "Ristrutturazione completa · Firenze",
        progress: 72,
        href: "/progetti/villa-aurora",
      },
    ],
    documents: [
      { type: "PDF", name: "Capitolato serramenti.pdf", meta: "18 min fa · Giulia", href: "/documenti/capitolato-serramenti" },
      { type: "DWG", name: "Tavola A12 - Cucina.dwg", meta: "Oggi · Andrea" },
      { type: "JPG", name: "Render cucina v3.jpg", meta: "Oggi · Cliente approvato" },
    ],
    activities: [
      { title: "Conferma finiture bagno", meta: "Villa Aurora · Entro oggi", date: "Oggi", urgent: true },
      { title: "Invia revisione tavole", meta: "Villa Aurora · ore 10:00", date: "Domani" },
      { title: "Carica verbale impianti", meta: "Villa Aurora · Sopralluogo", date: "12 agosto" },
    ],
    timeline: [
      { title: "Render cucina approvato", type: "Messaggio cliente", date: "2 giorni fa" },
      { title: "Invio revisione preventivo", type: "Email", date: "4 giorni fa" },
      { title: "Riunione di avanzamento", type: "Villa Aurora", date: "1 settimana fa" },
      { title: "Primo sopralluogo completato", type: "Visita cantiere", date: "2 settimane fa" },
    ],
    quotes: [
      { name: "Preventivo ristrutturazione completa", amount: "€ 284.500", status: "Approvato", date: "Mar 2025" },
      { name: "Extra finiture bagno master", amount: "€ 12.800", status: "In revisione", date: "Lug 2026" },
    ],
  },
  {
    id: "famiglia-bianchi",
    name: "Famiglia Bianchi",
    subtitle: "Cliente privato · Interior design residenziale",
    city: "Lucca",
    phone: "+39 347 882 1044",
    email: "bianchi.casa@example.it",
    lastContact: "Oggi",
    clientSince: "2024",
    activeProject: "Casa Livia",
    notes:
      "Famiglia con due bambini — priorità su spazi funzionali e materiali resistenti. Preferiscono riunioni il venerdì mattina.",
    kpis: {
      activeProjects: { value: 1, detail: "Casa Livia al 48%" },
      documents: { value: 12, detail: "2 in attesa firma" },
      openActivities: { value: 5, detail: "1 prioritaria" },
      lastContact: { value: "Oggi", detail: "Verifica campioni cucina" },
    },
    projects: [
      {
        id: "casa-livia",
        initials: "CL",
        name: "Casa Livia",
        description: "Interior design · Lucca",
        progress: 48,
        href: "/progetti",
      },
    ],
    documents: [
      { type: "PDF", name: "Moodboard living.pdf", meta: "Oggi · Giulia" },
      { type: "PDF", name: "Campioni cucina.pdf", meta: "Oggi · Fornitore" },
      { type: "DWG", name: "Layout piano terra.dwg", meta: "Ieri · Andrea" },
    ],
    activities: [
      { title: "Verifica materiali cucina", meta: "Casa Livia · Campioni", date: "Oggi", urgent: true },
      { title: "Presentazione moodboard", meta: "Casa Livia · Riunione", date: "15 agosto" },
    ],
    timeline: [
      { title: "Campioni cucina ricevuti", type: "Fornitore", date: "Oggi" },
      { title: "Moodboard living inviato", type: "Email", date: "Ieri" },
      { title: "Sopralluogo Casa Livia", type: "Visita", date: "3 giorni fa" },
    ],
    quotes: [
      { name: "Preventivo interior design", amount: "€ 96.200", status: "Approvato", date: "Gen 2025" },
    ],
  },
  {
    id: "neri-design",
    name: "Neri Design",
    subtitle: "Studio professionale · Progettazione commerciale",
    city: "Prato",
    phone: "+39 0574 221 908",
    email: "studio@neridesign.it",
    lastContact: "Ieri",
    clientSince: "2023",
    activeProject: "Studio N12",
    notes:
      "Studio di architettura partner — richiede consegne tecniche precise e documentazione BIM. Referente: Marco Neri.",
    kpis: {
      activeProjects: { value: 2, detail: "Studio N12 + consulenza" },
      documents: { value: 24, detail: "5 condivisi ieri" },
      openActivities: { value: 6, detail: "2 in scadenza" },
      lastContact: { value: "Ieri", detail: "Revisione tavole esecutive" },
    },
    projects: [
      {
        id: "studio-n12",
        initials: "N12",
        name: "Studio N12",
        description: "Coordinamento · Prato",
        progress: 31,
        href: "/progetti",
      },
      {
        id: "showroom-n",
        initials: "SN",
        name: "Showroom Neri",
        description: "Consulenza materiali · Prato",
        progress: 55,
        href: "/progetti",
      },
    ],
    documents: [
      { type: "DWG", name: "Tavole esecutive v2.dwg", meta: "Ieri · Andrea" },
      { type: "PDF", name: "Computo metrico.pdf", meta: "2 giorni fa · Giulia" },
      { type: "BIM", name: "Modello IFC export.ifc", meta: "3 giorni fa · Team" },
    ],
    activities: [
      { title: "Revisione tavole esecutive", meta: "Studio N12 · Con Marco", date: "Ieri" },
      { title: "Aggiornamento computo", meta: "Studio N12 · Entro venerdì", date: "12 agosto", urgent: true },
    ],
    timeline: [
      { title: "Tavole esecutive inviate", type: "Condivisione", date: "Ieri" },
      { title: "Riunione coordinamento", type: "Studio N12", date: "4 giorni fa" },
      { title: "Nuovo incarico Showroom", type: "Contratto", date: "2 settimane fa" },
    ],
    quotes: [
      { name: "Coordinamento Studio N12", amount: "€ 45.000", status: "Approvato", date: "Feb 2025" },
      { name: "Consulenza Showroom", amount: "€ 18.500", status: "Inviato", date: "Lug 2026" },
    ],
  },
  {
    id: "immobiliare-verde",
    name: "Immobiliare Verde",
    subtitle: "Agenzia immobiliare · Sviluppo residenziale",
    city: "Siena",
    phone: "+39 0577 440 112",
    email: "progetti@immobiliareverde.it",
    lastContact: "4 giorni fa",
    clientSince: "2022",
    activeProject: "Residenza Olmo",
    notes:
      "Cliente corporate con più unità immobiliari. Ciclo decisionale lungo — necessario report mensile avanzamento e allineamento con direzione commerciale.",
    kpis: {
      activeProjects: { value: 3, detail: "Residenza Olmo + 2 lotti" },
      documents: { value: 31, detail: "Report mensile da inviare" },
      openActivities: { value: 11, detail: "4 in attesa approvazione" },
      lastContact: { value: "4 giorni fa", detail: "Report avanzamento Q3" },
    },
    projects: [
      {
        id: "residenza-olmo",
        initials: "RO",
        name: "Residenza Olmo",
        description: "Sviluppo residenziale · Siena",
        progress: 62,
        href: "/progetti",
      },
      {
        id: "lotto-b",
        initials: "LB",
        name: "Lotto B",
        description: "Progettazione preliminare · Siena",
        progress: 22,
        href: "/progetti",
      },
      {
        id: "lotto-c",
        initials: "LC",
        name: "Lotto C",
        description: "Concept design · Siena",
        progress: 15,
        href: "/progetti",
      },
    ],
    documents: [
      { type: "PDF", name: "Report avanzamento Q3.pdf", meta: "4 giorni fa · Giulia" },
      { type: "PDF", name: "Planimetrie Lotto B.pdf", meta: "1 settimana fa · Andrea" },
      { type: "XLS", name: "Budget consolidato.xlsx", meta: "2 settimane fa · Admin" },
    ],
    activities: [
      { title: "Invio report mensile", meta: "Residenza Olmo · Direzione", date: "8 agosto", urgent: true },
      { title: "Revisione planimetrie Lotto B", meta: "Residenza Olmo · Team", date: "14 agosto" },
      { title: "Riunione commerciale", meta: "Tutti i lotti · Siena", date: "20 agosto" },
    ],
    timeline: [
      { title: "Report Q3 condiviso", type: "Email", date: "4 giorni fa" },
      { title: "Approvazione concept Lotto C", type: "Riunione", date: "1 settimana fa" },
      { title: "Aggiornamento budget", type: "Documento", date: "2 settimane fa" },
    ],
    quotes: [
      { name: "Residenza Olmo — fase 1", amount: "€ 520.000", status: "Approvato", date: "Nov 2024" },
      { name: "Lotto B — preliminare", amount: "€ 78.000", status: "In valutazione", date: "Giu 2026" },
    ],
  },
];

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function getClientById(id: string): Client | undefined {
  return clients.find((client) => client.id === id);
}

export function getAllClientIds(): string[] {
  return clients.map((client) => client.id);
}
