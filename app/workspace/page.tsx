import Link from "next/link";
import AppShell from "../components/AppShell";
import { getWorkspaceData } from "@/lib/db/queries";

export default async function WorkspacePage() {
  const data = await getWorkspaceData();

  return (
    <AppShell active="workspace">
      <div className="page" id="workspace">
        <div className="heroRow">
          <div>
            <span className="eyebrow">WORKSPACE</span>
            <h1>{data.greeting}</h1>
            <p>Qui trovi ciò che richiede la tua attenzione oggi.</p>
          </div>
          <div className="dateChip">{data.dateLabel}</div>
        </div>

        <div className="metricsGrid">
          <article className="metricCard">
            <span>Progetti attivi</span>
            <strong>{data.metrics.activeProjects.value}</strong>
            <small>{data.metrics.activeProjects.detail}</small>
          </article>
          <article className="metricCard">
            <span>Attività da chiudere</span>
            <strong>{data.metrics.openTasks.value}</strong>
            <small>{data.metrics.openTasks.detail}</small>
          </article>
          <article className="metricCard">
            <span>Documenti da approvare</span>
            <strong>{data.metrics.pendingDocs.value}</strong>
            <small>{data.metrics.pendingDocs.detail}</small>
          </article>
          <article className="metricCard">
            <span>Scadenze settimana</span>
            <strong>{data.metrics.weekDeadlines.value}</strong>
            <small>{data.metrics.weekDeadlines.detail}</small>
          </article>
        </div>

        <div className="mainGrid">
          <section className="panel">
            <div className="panelHeader">
              <div>
                <span className="eyebrow">PROGETTI</span>
                <h2>Progetti recenti</h2>
              </div>
              <Link href="/progetti">Vedi tutti</Link>
            </div>
            <div className="projectTable">
              {data.recentProjects.map((project) => (
                <Link className="projectRow projectRowLink" href={project.href} key={project.name}>
                  <div className="projectIcon">{project.name.slice(0, 1)}</div>
                  <div className="projectInfo">
                    <strong>{project.name}</strong>
                    <span>Cliente {project.client}</span>
                  </div>
                  <span className="status">{project.status}</span>
                  <div className="progressWrap">
                    <div className="progress">
                      <span style={{ width: `${project.progress}%` }} />
                    </div>
                    <small>{project.progress}%</small>
                  </div>
                  <span className="due">{project.due}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panelHeader">
              <div>
                <span className="eyebrow">OGGI</span>
                <h2>Attività</h2>
              </div>
              <Link href="/attivita">＋</Link>
            </div>
            <div className="taskList">
              {data.todayTasks.map((task) => (
                <label className="taskRow" key={task.label}>
                  <input type="checkbox" readOnly />
                  <span className="taskText">
                    <strong>{task.label}</strong>
                    <small>{task.meta}</small>
                  </span>
                  <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                </label>
              ))}
            </div>
            <Link className="ghostButton linkButton" href="/attivita">
              ＋ Aggiungi attività
            </Link>
          </section>
        </div>

        <div className="bottomGrid">
          <section className="panel">
            <div className="panelHeader">
              <div>
                <span className="eyebrow">AGENDA</span>
                <h2>Questa settimana</h2>
              </div>
              <Link href="/calendario">Calendario</Link>
            </div>
            <div className="agenda">
              {data.agenda.flatMap((item) => [
                <div className={`agendaDay ${item.active ? "activeDay" : ""}`} key={`${item.day}-${item.date}-day`}>
                  <span>{item.day}</span>
                  <strong>{item.date}</strong>
                </div>,
                <div className={`agendaItem ${item.muted ? "muted" : ""}`} key={`${item.day}-${item.date}-item`}>
                  <b>{item.time ?? "—"}</b>
                  <span>{item.label ?? "Nessun appuntamento"}</span>
                </div>,
              ])}
            </div>
          </section>

          <section className="panel activityPanel">
            <div className="panelHeader">
              <div>
                <span className="eyebrow">TIMELINE</span>
                <h2>Ultime attività</h2>
              </div>
            </div>
            <div className="timeline">
              {data.timeline.map((item) => (
                <div key={item.title}>
                  <i />
                  <p>
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                    <small>{item.time}</small>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
