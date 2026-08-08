import Link from "next/link";
import type { ClientDetail } from "@/lib/db/types";
import ClientOverview from "./ClientOverview";
import type { ClientTab } from "./ClientTabs";

type ClientTabContentProps = {
  client: ClientDetail;
  activeTab: ClientTab;
};

export default function ClientTabContent({ client, activeTab }: ClientTabContentProps) {
  if (activeTab === "Panoramica") {
    return <ClientOverview client={client} />;
  }

  if (activeTab === "Progetti") {
    return (
      <section className="panel clientTabPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">PROGETTI</span>
            <h2>Tutti i progetti collegati</h2>
          </div>
          <Link href="/progetti">Apri archivio</Link>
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
    );
  }

  if (activeTab === "Documenti") {
    return (
      <section className="panel clientTabPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">DOCUMENTI</span>
            <h2>Archivio documenti</h2>
          </div>
          <Link href="/documenti">Apri archivio</Link>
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
    );
  }

  if (activeTab === "Attività") {
    return (
      <section className="panel clientTabPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">ATTIVITÀ</span>
            <h2>Attività aperte</h2>
          </div>
          <Link href="/attivita">Vedi tutte</Link>
        </div>
        <div className="focusTasks">
          {client.activities.map((activity) => (
            <div key={activity.title}>
              <i className={activity.urgent ? "urgentDot" : undefined} />
              <span>
                <b>{activity.title}</b>
                <small>
                  {activity.meta} · {activity.date}
                </small>
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (activeTab === "Preventivi") {
    return (
      <section className="panel clientTabPanel">
        <div className="panelHeader">
          <div>
            <span className="eyebrow">PREVENTIVI</span>
            <h2>Preventivi e offerte</h2>
          </div>
          <button type="button" className="primaryButton">
            ＋ Nuovo preventivo
          </button>
        </div>
        <div className="clientQuoteList">
          {client.quotes.map((quote) => (
            <div className="clientQuoteRow" key={quote.name}>
              <div>
                <b>{quote.name}</b>
                <small>{quote.date}</small>
              </div>
              <span className="clientQuoteAmount">{quote.amount}</span>
              <em>{quote.status}</em>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="panel clientTabPanel">
      <div className="panelHeader">
        <div>
          <span className="eyebrow">CRONOLOGIA</span>
          <h2>Storico completo</h2>
        </div>
      </div>
      <div className="timeline compactTimeline">
        {client.timeline.map((event) => (
          <div key={`${event.title}-${event.date}-full`}>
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
  );
}
