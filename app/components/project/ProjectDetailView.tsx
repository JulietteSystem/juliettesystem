import Link from "next/link";
import type { ProjectDetail } from "@/lib/db/types";

const tabs = [
  { label: "Panoramica", href: "#panoramica" },
  { label: "Attività", href: "/attivita" },
  { label: "Documenti", href: "/documenti" },
  { label: "Computo", href: "#computo" },
  { label: "Preventivo", href: "#preventivo" },
  { label: "Materiali", href: "#materiali" },
  { label: "Calendario", href: "/calendario" },
  { label: "Team", href: "/team" },
  { label: "Cronologia", href: "#cronologia" },
];

export default function ProjectDetailView({ project }: { project: ProjectDetail }) {
  return (
    <>
      <div className="projectBreadcrumb">
        <Link href="/progetti">Progetti</Link>
        <span>›</span>
        <b>{project.name}</b>
      </div>
      <div className="projectHero">
        <div>
          <div className="projectTitleLine">
            <h1>{project.name}</h1>
            <span className="status">{project.status}</span>
          </div>
          <p>
            {project.clientName} · {project.location} · {project.description}
          </p>
        </div>
        <div className="projectHeroActions">
          <button type="button" className="softButton">
            Condividi
          </button>
          <Link className="primaryButton linkButton" href="/attivita">
            ＋ Nuova attività
          </Link>
        </div>
      </div>
      <div className="projectHealth">
        <div className="healthProgress">
          <span className="eyebrow">AVANZAMENTO</span>
          <strong>{project.progress}%</strong>
          <div className="bigProgress">
            <span style={{ width: `${project.progress}%` }} />
          </div>
        </div>
        <div>
          <span className="eyebrow">CONSEGNA</span>
          <strong>{project.dueDate}</strong>
          <small>{project.dueDaysLabel}</small>
        </div>
        <div>
          <span className="eyebrow">ATTIVITÀ APERTE</span>
          <strong>{project.openTasks}</strong>
          <small>{project.urgentTasks} prioritarie</small>
        </div>
        <div>
          <span className="eyebrow">DOCUMENTI</span>
          <strong>{project.docsCount}</strong>
          <small>{project.pendingDocs} da approvare</small>
        </div>
      </div>

      <div className="projectTabs">
        {tabs.map((tab, index) => (
          <Link className={index === 0 ? "active" : ""} href={tab.href} key={tab.label}>
            {tab.label}
          </Link>
        ))}
      </div>

      <section className="projectBrief">
        <span className="eyebrow">OGGI</span>
        <h2>{project.name} procede bene.</h2>
        <p>{project.brief}</p>
      </section>

      <div className="projectOverviewGrid">
        <section className="panel projectTimelinePanel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">FASE DI PROGETTO</span>
              <h2>Timeline</h2>
            </div>
            <span className="smallMuted">61% del tempo trascorso</span>
          </div>
          <div className="phaseTrack">
            {project.phases.map(([label, val]) => (
              <div key={label as string}>
                <span>{label}</span>
                <i>
                  <b style={{ width: `${val}%` }} />
                </i>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">PRIORITÀ</span>
              <h2>Da fare adesso</h2>
            </div>
            <Link href="/attivita">Vedi tutte</Link>
          </div>
          <div className="focusTasks">
            {project.focusTasks.map((task) => (
              <div key={task.title}>
                <i className={task.urgent ? "urgentDot" : undefined} />
                <span>
                  <b>{task.title}</b>
                  <small>{task.meta}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="projectOverviewGrid secondRow">
        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">DOCUMENTI</span>
              <h2>Ultimi file</h2>
            </div>
            <Link href="/documenti">Apri archivio</Link>
          </div>
          <div className="documentList">
            {project.documents.map((doc) => (
              <div key={doc.name}>
                <span>{doc.type}</span>
                <p>
                  {doc.href ? (
                    <Link href={doc.href}>
                      <b>{doc.name}</b>
                    </Link>
                  ) : (
                    <b>{doc.name}</b>
                  )}
                  <small>{doc.meta}</small>
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">ATTIVITÀ RECENTI</span>
              <h2>Cosa è successo</h2>
            </div>
          </div>
          <div className="timeline compactTimeline">
            {project.timeline.map((item) => (
              <div key={`${item.title}-${item.time}`}>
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
    </>
  );
}
