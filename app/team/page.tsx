import Link from "next/link";
import AppShell from "../components/AppShell";
import InviteMemberButton from "../components/forms/InviteMemberButton";
import { getTeamList } from "@/lib/db/queries";

export default async function TeamPage() {
  const people = await getTeamList();
  const totalProjects = people.reduce((sum, person) => sum + person.projects, 0);
  const totalTasks = people.reduce((sum, person) => sum + person.tasks, 0);
  const roles = new Set(people.map((person) => person.role)).size;

  return (
    <AppShell active="team">
      <div className="page genericPage teamPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">TEAM</span>
            <h1>Le persone che fanno avanzare ogni progetto.</h1>
            <p>Ruoli, carichi di lavoro e responsabilità sempre visibili nello stesso spazio.</p>
          </div>
          <InviteMemberButton />
        </div>

        <div className="teamSummaryStrip">
          <span><b>{people.length}</b> Persone</span>
          <span><b>{totalProjects}</b> Progetti attivi</span>
          <span><b>{totalTasks}</b> Attività aperte</span>
          <span><b>{roles}</b> Ruoli</span>
        </div>

        <div className="teamGrid">
          {people.map((person, index) => (
            <Link href={person.href} className="teamCard" key={person.id}>
              <div className="teamCardTop">
                <div className="teamAvatar">{person.initials}</div>
                <span className={`presence ${index === 1 || index === 3 ? "busy" : ""}`}>
                  {person.status}
                </span>
              </div>
              <h2>{person.name}</h2>
              <p>{person.role} · {person.city}</p>
              <div className="teamStats">
                <span><small>PROGETTI</small><b>{person.projects}</b></span>
                <span><small>ATTIVITÀ</small><b>{person.tasks}</b></span>
              </div>
              <div className="workload">
                <span>Carico di lavoro</span>
                <div><i style={{ width: `${person.workload}%` }} /></div>
              </div>
              <div className="teamFooter">
                <span>Ultima attività · {index === 0 ? "5 min fa" : "oggi"}</span>
                <b>Apri profilo →</b>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
