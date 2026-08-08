import Link from "next/link";

const projects = [
  { name: "Villa Aurora", client: "Rossi", status: "In corso", progress: 72, due: "18 ago" },
  { name: "Casa Livia", client: "Bianchi", status: "Revisione", progress: 48, due: "22 ago" },
  { name: "Studio N12", client: "Neri", status: "In attesa", progress: 31, due: "29 ago" },
];

const tasks = [
  { label: "Inviare revisione tavole esecutive", meta: "Villa Aurora · Oggi", priority: "Alta" },
  { label: "Confermare campioni materiali", meta: "Casa Livia · 11:30", priority: "Media" },
  { label: "Caricare verbale sopralluogo", meta: "Studio N12 · 16:00", priority: "Media" },
];

export default function Home() {
  return (
    <main className="appShell">
      <aside className="sidebar">
        <div className="brandBlock">
          <img className="brandLogo" src="/juliettesystem-logo.png" alt="Logo JulietteSystem" />
          <div>
            <div className="brandName">JulietteSystem</div>
            <div className="brandPayoff">Organizza. Semplifica. Costruisci.</div>
          </div>
        </div>

        <nav className="navList" aria-label="Navigazione principale">
          <a className="navItem active" href="#workspace"><span>⌂</span> Workspace</a>
          <a className="navItem" href="#projects"><span>▦</span> Progetti</a>
          <a className="navItem" href="#tasks"><span>✓</span> Attività</a>
          <a className="navItem" href="#calendar"><span>□</span> Calendario</a>
          <a className="navItem" href="#documents"><span>▤</span> Documenti</a>
          <a className="navItem" href="#clients"><span>○</span> Clienti</a>
          <a className="navItem" href="#team"><span>◎</span> Team</a>
        </nav>

        <div className="sidebarBottom">
          <a className="navItem" href="#settings"><span>⚙</span> Impostazioni</a>
          <Link className="profileMini" href="/login">
            <div className="avatar">GN</div>
            <div><strong>Giulia</strong><small>Amministratore</small></div>
          </Link>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div className="searchBox">⌕ <span>Cerca progetti, documenti, clienti...</span><kbd>⌘ K</kbd></div>
          <div className="topActions">
            <button className="iconButton" aria-label="Notifiche">◔</button>
            <button className="primaryButton">＋ Nuovo</button>
          </div>
        </header>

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
            <section className="panel" id="projects">
              <div className="panelHeader"><div><span className="eyebrow">PROGETTI</span><h2>Progetti recenti</h2></div><button>Vedi tutti</button></div>
              <div className="projectTable">
                {projects.map((p) => (
                  <div className="projectRow" key={p.name}>
                    <div className="projectIcon">{p.name.slice(0,1)}</div>
                    <div className="projectInfo"><strong>{p.name}</strong><span>Cliente {p.client}</span></div>
                    <span className="status">{p.status}</span>
                    <div className="progressWrap"><div className="progress"><span style={{ width: `${p.progress}%` }} /></div><small>{p.progress}%</small></div>
                    <span className="due">{p.due}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel" id="tasks">
              <div className="panelHeader"><div><span className="eyebrow">OGGI</span><h2>Attività</h2></div><button>＋</button></div>
              <div className="taskList">
                {tasks.map((t) => (
                  <label className="taskRow" key={t.label}>
                    <input type="checkbox" />
                    <span className="taskText"><strong>{t.label}</strong><small>{t.meta}</small></span>
                    <span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span>
                  </label>
                ))}
              </div>
              <button className="ghostButton">＋ Aggiungi attività</button>
            </section>
          </div>

          <div className="bottomGrid">
            <section className="panel" id="calendar">
              <div className="panelHeader"><div><span className="eyebrow">AGENDA</span><h2>Questa settimana</h2></div><button>Calendario</button></div>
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
      </section>
    </main>
  );
}
