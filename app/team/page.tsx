import Link from "next/link";
import AppChrome from "../components/AppChrome";

const people = [
  { initials:"GN", name:"Giulia Nicolini", role:"Amministratore", city:"Firenze", projects:6, tasks:14, status:"Disponibile", href:"/team/giulia-nicolini" },
  { initials:"AR", name:"Andrea Rinaldi", role:"Project Manager", city:"Prato", projects:4, tasks:11, status:"In sopralluogo", href:"/team" },
  { initials:"SB", name:"Sara Bianchi", role:"Interior Designer", city:"Lucca", projects:3, tasks:9, status:"Disponibile", href:"/team" },
  { initials:"LM", name:"Luca Moretti", role:"Tecnico di cantiere", city:"Siena", projects:5, tasks:17, status:"In cantiere", href:"/team" },
];

export default function TeamPage(){
  return <AppChrome active="team">
    <div className="page genericPage teamPage">
      <div className="pageTitleRow">
        <div><span className="eyebrow">TEAM</span><h1>Le persone che fanno avanzare ogni progetto.</h1><p>Ruoli, carichi di lavoro e responsabilità sempre visibili nello stesso spazio.</p></div>
        <button className="primaryButton">＋ Invita persona</button>
      </div>

      <div className="teamSummaryStrip">
        <span><b>8</b> Persone</span><span><b>18</b> Progetti attivi</span><span><b>51</b> Attività aperte</span><span><b>4</b> Ruoli</span>
      </div>

      <div className="teamGrid">
        {people.map((person, index) => <Link href={person.href} className="teamCard" key={person.name}>
          <div className="teamCardTop"><div className="teamAvatar">{person.initials}</div><span className={`presence ${index===1 || index===3 ? "busy" : ""}`}>{person.status}</span></div>
          <h2>{person.name}</h2><p>{person.role} · {person.city}</p>
          <div className="teamStats"><span><small>PROGETTI</small><b>{person.projects}</b></span><span><small>ATTIVITÀ</small><b>{person.tasks}</b></span></div>
          <div className="workload"><span>Carico di lavoro</span><div><i style={{width:`${index===0?68:index===1?81:index===2?54:74}%`}}/></div></div>
          <div className="teamFooter"><span>Ultima attività · {index===0?"5 min fa":"oggi"}</span><b>Apri profilo →</b></div>
        </Link>)}
      </div>
    </div>
  </AppChrome>
}
