import Link from "next/link";
import type { ClientDetail } from "@/lib/db/types";

type ClientOverviewProps = {
  client: ClientDetail;
};

export default function ClientOverview({ client }: ClientOverviewProps) {
  return (
    <div className="clientOverviewLayout">
      <section className="panel clientNotesPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">NOTE</span>
            <h2>Note cliente</h2>
          </div>
        </div>
        <div className="clientNotesBox">
          <p>{client.notes}</p>
        </div>
      </section>

      <div className="clientOverviewGrid">
        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">DOCUMENTI</span>
              <h2>Ultimi documenti</h2>
            </div>
            <Link href="/documenti">Vedi tutti</Link>
          </div>
          <div className="documentList">
            {client.documents.map((doc) => (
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
              <span className="eyebrow">ATTIVITÀ</span>
              <h2>Ultime attività</h2>
            </div>
            <Link href="/attivita">Vedi tutte</Link>
          </div>
          <div className="focusTasks">
            {client.activities.map((activity) => (
              <div key={activity.title}>
                <i className={activity.urgent ? "urgentDot" : undefined} />
                <span>
                  <b>{activity.title}</b>
                  <small>{activity.meta}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="clientOverviewGrid secondRow">
        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">PROGETTI</span>
              <h2>Progetti collegati</h2>
            </div>
            <Link href="/progetti">Vedi tutti</Link>
          </div>
          {client.projects.map((project) => (
            <Link className="linkedProject" href={project.href} key={project.id}>
              <span>{project.initials}</span>
              <div>
                <b>{project.name}</b>
                <small>{project.description}</small>
              </div>
              <em>{project.progress}%</em>
            </Link>
          ))}
        </section>

        <section className="panel">
          <div className="panelHeader">
            <div>
              <span className="eyebrow">CRONOLOGIA</span>
              <h2>Timeline ultimi eventi</h2>
            </div>
          </div>
          <div className="timeline compactTimeline">
            {client.timeline.map((event) => (
              <div key={`${event.title}-${event.date}`}>
                <i />
                <p>
                  <strong>{event.title}</strong>
                  <span>{event.type}</span>
                  <small>{event.date}</small>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
