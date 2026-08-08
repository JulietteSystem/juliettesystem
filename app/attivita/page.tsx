"use client";
import { useState } from "react";
import AppChrome from "../components/AppChrome";
const tasks=[
  {title:'Conferma finiture bagno',project:'Villa Aurora',due:'Oggi',priority:'Alta',assignee:'Giulia Nicolini',note:'Confermare con il cliente finitura rubinetteria e colore mobile lavabo prima dell’ordine.'},
  {title:'Invia revisione tavole esecutive',project:'Villa Aurora',due:'Domani',priority:'Alta',assignee:'Andrea Rinaldi',note:'Preparare PDF revisione A12-A18 e inviare al team impianti.'},
  {title:'Campioni materiali cucina',project:'Casa Livia',due:'11 ago',priority:'Media',assignee:'Sara Bianchi',note:'Verificare campioni top, frontali e maniglie.'},
  {title:'Verbale sopralluogo',project:'Studio N12',due:'12 ago',priority:'Media',assignee:'Giulia Nicolini',note:'Chiudere verbale e allegare fotografie.'},
  {title:'Richiesta preventivo serramenti',project:'Residenza Olmo',due:'14 ago',priority:'Bassa',assignee:'Luca Moretti',note:'Inviare abaco serramenti aggiornato a due fornitori.'}
];
export default function Page(){
  const [selected,setSelected]=useState<(typeof tasks)[number]|null>(null);
  return <AppChrome active="attivita"><div className="page genericPage"><div className="pageTitleRow"><div><span className="eyebrow">ATTIVITÀ</span><h1>Il lavoro da fare, senza rumore.</h1><p>Priorità, responsabilità e scadenze in una vista semplice.</p></div><button className="primaryButton">＋ Nuova attività</button></div><section className="panel"><div className="taskBoardHeader"><span>Attività</span><span>Progetto</span><span>Scadenza</span><span>Priorità</span></div>{tasks.map(t=><button className="taskBoardRow taskBoardButton" key={t.title} onClick={()=>setSelected(t)}><label onClick={(e)=>e.stopPropagation()}><input type="checkbox"/><b>{t.title}</b></label><span>{t.project}</span><span>{t.due}</span><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span></button>)}</section></div>
  {selected&&<div className="drawerBackdrop" onMouseDown={()=>setSelected(null)}><aside className="detailDrawer" onMouseDown={(e)=>e.stopPropagation()}><button className="drawerClose" onClick={()=>setSelected(null)}>×</button><span className="eyebrow">ATTIVITÀ</span><h2>{selected.title}</h2><p className="drawerProject">{selected.project}</p><div className="drawerInfo"><span><small>SCADENZA</small><b>{selected.due}</b></span><span><small>PRIORITÀ</small><b>{selected.priority}</b></span><span><small>ASSEGNATA A</small><b>{selected.assignee}</b></span><span><small>STATO</small><b>Da fare</b></span></div><div className="drawerSection"><small>DESCRIZIONE</small><p>{selected.note}</p></div><div className="drawerSection"><small>CHECKLIST</small><label><input type="checkbox"/> Verifica informazioni</label><label><input type="checkbox"/> Condivisione con il cliente</label><label><input type="checkbox"/> Archivia conferma</label></div><button className="primaryButton drawerAction">Segna come completata</button></aside></div>}
  </AppChrome>}
