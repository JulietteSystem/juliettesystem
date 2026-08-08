import Link from "next/link";
import AppShell from "../components/AppShell";
import NewProjectButton from "../components/forms/NewProjectButton";
import { getProjectsList } from "@/lib/db/queries";

export default async function ProjectsPage() {
  const projects = await getProjectsList();
  const total = projects.length;
  const active = projects.filter((p) => p.status === "In corso").length;
  const review = projects.filter((p) => p.status === "Revisione").length;
  const done = projects.filter((p) => p.status === "Concluso").length;

  return (
    <AppShell active="progetti">
      <div className="page projectsPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">PROGETTI</span>
            <h1>Tutti i lavori, in un unico spazio.</h1>
            <p>Stato, scadenze, documenti e attività sempre collegati al progetto giusto.</p>
          </div>
          <NewProjectButton />
        </div>

        <div className="projectSummaryStrip">
          <span><b>{total}</b> Totali</span>
          <span><b>{active}</b> Attivi</span>
          <span><b>{review}</b> In revisione</span>
          <span><b>{done}</b> Conclusi</span>
        </div>

        <div className="projectToolbar">
          <div className="searchBox projectSearch">⌕ <span>Cerca progetto, cliente, città...</span></div>
          <div className="filterPills">
            <button className="selected" type="button">Tutti</button>
            <button type="button">Attivi</button>
            <button type="button">Revisione</button>
            <button type="button">In attesa</button>
            <button type="button">Conclusi</button>
          </div>
          <div className="viewSwitch">
            <button className="selected" type="button">▦</button>
            <button type="button">☰</button>
            <button type="button">▥</button>
          </div>
        </div>

        <div className="projectsGrid">
          {projects.map((project) => (
            <Link href={project.href} className="projectCard" key={project.slug}>
              <div className="projectCardTop">
                <div className="projectMonogram">{project.name.slice(0, 1)}</div>
                <span className={`projectStatus status-${project.status.toLowerCase().replace(" ", "-")}`}>
                  {project.status}
                </span>
              </div>
              <h2>{project.name}</h2>
              <p>{project.client} · {project.city}</p>
              <div className="projectProgress">
                <div><span style={{ width: `${project.progress}%` }} /></div>
                <b>{project.progress}%</b>
              </div>
              <div className="projectMetaGrid">
                <span><small>SCADENZA</small><b>{project.due}</b></span>
                <span><small>TEAM</small><b>{project.team} persone</b></span>
                <span><small>DOCUMENTI</small><b>{project.docs}</b></span>
                <span><small>ATTIVITÀ</small><b>{project.tasks}</b></span>
              </div>
              <div className="projectCardFooter">
                <span>Ultimo aggiornamento oggi</span>
                <b>Apri progetto →</b>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
