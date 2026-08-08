import Link from "next/link";
import AppChrome from "../components/AppChrome";

const projects = [
  { name:"Villa Aurora", client:"Elena Rossi", city:"Firenze", status:"In corso", progress:72, due:"18 agosto", docs:18, tasks:24, team:4 },
  { name:"Casa Livia", client:"Famiglia Bianchi", city:"Lucca", status:"Revisione", progress:48, due:"22 agosto", docs:12, tasks:17, team:3 },
  { name:"Studio N12", client:"Neri Design", city:"Prato", status:"In attesa", progress:31, due:"29 agosto", docs:9, tasks:11, team:5 },
  { name:"Residenza Olmo", client:"Immobiliare Verde", city:"Siena", status:"In corso", progress:61, due:"6 settembre", docs:26, tasks:32, team:6 },
  { name:"Loft 27", client:"Marco Guidi", city:"Pisa", status:"Concept", progress:18, due:"18 settembre", docs:7, tasks:9, team:2 },
  { name:"Casa Duna", client:"Sara Conti", city:"Livorno", status:"Concluso", progress:100, due:"30 luglio", docs:34, tasks:41, team:4 },
];

export default function ProjectsPage(){
  return <AppChrome active="progetti">
    <div className="page projectsPage">
      <div className="pageTitleRow">
        <div><span className="eyebrow">PROGETTI</span><h1>Tutti i lavori, in un unico spazio.</h1><p>Stato, scadenze, documenti e attività sempre collegati al progetto giusto.</p></div>
        <button className="primaryButton">＋ Nuovo progetto</button>
      </div>

      <div className="projectSummaryStrip">
        <span><b>32</b> Totali</span><span><b>18</b> Attivi</span><span><b>6</b> In revisione</span><span><b>8</b> Conclusi</span>
      </div>

      <div className="projectToolbar">
        <div className="searchBox projectSearch">⌕ <span>Cerca progetto, cliente, città...</span></div>
        <div className="filterPills"><button className="selected">Tutti</button><button>Attivi</button><button>Revisione</button><button>In attesa</button><button>Conclusi</button></div>
        <div className="viewSwitch"><button className="selected">▦</button><button>☰</button><button>▥</button></div>
      </div>

      <div className="projectsGrid">
        {projects.map((p,index)=><Link href={index===0?"/progetti/villa-aurora":"/progetti"} className="projectCard" key={p.name}>
          <div className="projectCardTop"><div className="projectMonogram">{p.name.slice(0,1)}</div><span className={`projectStatus status-${p.status.toLowerCase().replace(" ","-")}`}>{p.status}</span></div>
          <h2>{p.name}</h2><p>{p.client} · {p.city}</p>
          <div className="projectProgress"><div><span style={{width:`${p.progress}%`}}/></div><b>{p.progress}%</b></div>
          <div className="projectMetaGrid"><span><small>SCADENZA</small><b>{p.due}</b></span><span><small>TEAM</small><b>{p.team} persone</b></span><span><small>DOCUMENTI</small><b>{p.docs}</b></span><span><small>ATTIVITÀ</small><b>{p.tasks}</b></span></div>
          <div className="projectCardFooter"><span>Ultimo aggiornamento oggi</span><b>Apri progetto →</b></div>
        </Link>)}
      </div>
    </div>
  </AppChrome>
}
