"use client";
import { useState } from "react";
import AppChrome from "../components/AppChrome";
const docs=[
  {name:'Capitolato serramenti.pdf',project:'Villa Aurora',type:'PDF',updated:'Oggi, 18:42',version:'v5',author:'Giulia Nicolini',size:'4,2 MB'},
  {name:'Tavola A12 - Cucina.dwg',project:'Villa Aurora',type:'DWG',updated:'Oggi, 17:20',version:'v12',author:'Andrea Rinaldi',size:'12,8 MB'},
  {name:'Render cucina v3.jpg',project:'Villa Aurora',type:'JPG',updated:'Oggi, 15:08',version:'v3',author:'Sara Bianchi',size:'8,7 MB'},
  {name:'Computo revisione 04.xlsx',project:'Casa Livia',type:'XLSX',updated:'Ieri',version:'v4',author:'Giulia Nicolini',size:'1,1 MB'},
  {name:'Verbale sopralluogo 07.pdf',project:'Studio N12',type:'PDF',updated:'Ieri',version:'v7',author:'Luca Moretti',size:'2,6 MB'}
];
export default function Page(){
 const [selected,setSelected]=useState<(typeof docs)[number]|null>(null);
 return <AppChrome active="documenti"><div className="page genericPage"><div className="pageTitleRow"><div><span className="eyebrow">DOCUMENTI</span><h1>Ogni file nel suo contesto.</h1><p>Versioni, progetto e aggiornamenti senza cartelle impossibili da ricordare.</p></div><button className="primaryButton">＋ Carica documento</button></div><section className="panel"><div className="documentTableHeader"><span>Nome</span><span>Progetto</span><span>Tipo</span><span>Aggiornato</span></div>{docs.map(d=><button className="documentTableRow documentRowButton" key={d.name} onClick={()=>setSelected(d)}><b>{d.name}</b><span>{d.project}</span><span className="fileType">{d.type}</span><span>{d.updated}</span></button>)}</section></div>
 {selected&&<div className="drawerBackdrop" onMouseDown={()=>setSelected(null)}><aside className="detailDrawer documentDrawer" onMouseDown={(e)=>e.stopPropagation()}><button className="drawerClose" onClick={()=>setSelected(null)}>×</button><div className="docPreview"><span>{selected.type}</span><i></i><i></i><i></i><i></i></div><span className="eyebrow">DOCUMENTO</span><h2>{selected.name}</h2><p className="drawerProject">{selected.project}</p><div className="drawerInfo"><span><small>VERSIONE</small><b>{selected.version}</b></span><span><small>DIMENSIONE</small><b>{selected.size}</b></span><span><small>AUTORE</small><b>{selected.author}</b></span><span><small>AGGIORNATO</small><b>{selected.updated}</b></span></div><div className="drawerSection"><small>CRONOLOGIA VERSIONI</small><p><b>{selected.version}</b> · versione corrente</p><p>v precedente · approvata</p><p>v iniziale · caricamento</p></div><div className="drawerActions"><button className="softButton">Scarica</button><button className="primaryButton">Apri documento</button></div></aside></div>}
 </AppChrome>}
