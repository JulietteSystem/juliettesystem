import Link from "next/link";
import AppChrome from "../components/AppChrome";

const projects = [
  { name: "Villa Aurora", client: "Rossi", status: "In corso", progress: 72, due: "18 ago", href: "/progetti/villa-aurora" },
  { name: "Casa Livia", client: "Bianchi", status: "Revisione", progress: 48, due: "22 ago", href: "/progetti" },
  { name: "Studio N12", client: "Neri", status: "In attesa", progress: 31, due: "29 ago", href: "/progetti" },
];

const tasks = [
  { label: "Inviare revisione tavole esecutive", meta: "Villa Aurora · Oggi", priority: "Alta" },
  { label: "Confermare campioni materiali", meta: "Casa Livia · 11:30", priority: "Media" },
  { label: "Caricare verbale sopralluogo", meta: "Studio N12 · 16:00", priority: "Media" },
];

export default function WorkspacePage() {
  return (
    <AppChrome active="workspace">
      <div className="page" id="workspace">
        <div className="heroRow">
          <div>
            <span className="eyebrow">WORKSPACE</span>
            <h1>Buonasera, Giulia.</h1>
            <p>Qui trovi ciò che richiede la tua attenzione oggi.</p>
          </div>
          <div className="dateChip">Sabato 8 agosto</div>
        </div>

        <div className="metricsGrid">
          <article className="metricCard"><span>Progetti attivi</span><strong>12</strong><small>+2 questo mese</small></article>
          <article className="metricCard"><span>Attività da chiudere</span><strong>8</strong><small>3 ad alta priorità</small></article>
          <article className="metricCard"><span>Documenti da approvare</span><strong>3</strong><small>1 ricevuto oggi</small></article>
          <article className="metricCard"><span>Scadenze settimana</span><strong>5</strong><small>Prossima: 11 agosto</small></article>
        </div>

        <div className="mainGrid">
          <section className="panel">
            <div className="panelHeader"><div><span className="eyebrow">PROGETTI</span><h2>Progetti recenti</h2></div><Link href="/progetti">Vedi tutti</Link></div>
            <div className="projectTable">
              {projects.map((p) => (
                <Link className="projectRow projectRowLink" href={p.href} key={p.name}>
                  <div className="projectIcon">{p.name.slice(0,1)}</div>
                  <div className="projectInfo"><strong>{p.name}</strong><span>Cliente {p.client}</span></div>
                  <span className="status">{p.status}</span>
                  <div className="progressWrap"><div className="progress"><span style={{ width: `${p.progress}%` }} /></div><small>{p.progress}%</small></div>
                  <span className="due">{p.due}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panelHeader"><div><span className="eyebrow">OGGI</span><h2>Attività</h2></div><Link href="/attivita">＋</Link></div>
            <div className="taskList">
              {tasks.map((t) => (
                <label className="taskRow" key={t.label}>
                  <input type="checkbox" />
                  <span className="taskText"><strong>{t.label}</strong><small>{t.meta}</small></span>
                  <span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span>
                </label>
              ))}
            </div>
            <Link className="ghostButton linkButton" href="/attivita">＋ Aggiungi attività</Link>
          </section>
        </div>

        <div className="bottomGrid">
          <section className="panel">
            <div className="panelHeader"><div><span className="eyebrow">AGENDA</span><h2>Questa settimana</h2></div><Link href="/calendario">Calendario</Link></div>
            <div className="agenda">
              <div className="agendaDay"><span>LUN</span><strong>10</strong></div><div className="agendaItem"><b>09:30</b><span>Riunione Villa Aurora</span></div>
              <div className="agendaDay activeDay"><span>MAR</span><strong>11</strong></div><div className="agendaItem"><b>14:00</b><span>Sopralluogo Casa Livia</span></div>
              <div className="agendaDay"><span>MER</span><strong>12</strong></div><div className="agendaItem muted"><b>—</b><span>Nessun appuntamento</span></div>
            </div>
          </section>

          <section className="panel activityPanel">
            <div className="panelHeader"><div><span className="eyebrow">TIMELINE</span><h2>Ultime attività</h2></div></div>
            <div className="timeline">
              <div><i></i><p><strong>Nuovo documento caricato</strong><span>Capitolato serramenti · Villa Aurora</span><small>18 min fa</small></p></div>
              <div><i></i><p><strong>Attività completata</strong><span>Revisione computo metrico</span><small>1 ora fa</small></p></div>
              <div><i></i><p><strong>Commento del cliente</strong><span>Casa Livia · Moodboard cucina</span><small>2 ore fa</small></p></div>
            </div>
          </section>
        </div>
      </div>
    </AppChrome>
  );
}
