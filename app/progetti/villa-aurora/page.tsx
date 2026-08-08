import Link from "next/link";
import AppChrome from "../../components/AppChrome";

const tabs = [
  {label:"Panoramica",href:"#panoramica"},
  {label:"Attività",href:"/attivita"},
  {label:"Documenti",href:"/documenti"},
  {label:"Computo",href:"#computo"},
  {label:"Preventivo",href:"#preventivo"},
  {label:"Materiali",href:"#materiali"},
  {label:"Calendario",href:"/calendario"},
  {label:"Team",href:"/team"},
  {label:"Cronologia",href:"#cronologia"}
];

export default function VillaAuroraPage(){
  return <AppChrome active="progetti">
    <div className="page projectDetailPage">
      <div className="projectBreadcrumb"><Link href="/progetti">Progetti</Link><span>›</span><b>Villa Aurora</b></div>
      <div className="projectHero">
        <div><div className="projectTitleLine"><h1>Villa Aurora</h1><span className="status">In corso</span></div><p>Elena Rossi · Firenze · Ristrutturazione completa</p></div>
        <div className="projectHeroActions"><button className="softButton">Condividi</button><button className="primaryButton">＋ Nuova attività</button></div>
      </div>
      <div className="projectHealth">
        <div className="healthProgress"><span className="eyebrow">AVANZAMENTO</span><strong>72%</strong><div className="bigProgress"><span style={{width:"72%"}}/></div></div>
        <div><span className="eyebrow">CONSEGNA</span><strong>18 agosto</strong><small>10 giorni</small></div>
        <div><span className="eyebrow">ATTIVITÀ APERTE</span><strong>8</strong><small>3 prioritarie</small></div>
        <div><span className="eyebrow">DOCUMENTI</span><strong>18</strong><small>3 da approvare</small></div>
      </div>

      <div className="projectTabs">{tabs.map((t,i)=><Link className={i===0?"active":""} href={t.href} key={t.label}>{t.label}</Link>)}</div>

      <section className="projectBrief"><span className="eyebrow">OGGI</span><h2>Villa Aurora procede bene.</h2><p>Il cliente ha approvato il render della cucina. Restano 3 attività urgenti e domani è previsto il sopralluogo impianti.</p></section>

      <div className="projectOverviewGrid">
        <section className="panel projectTimelinePanel">
          <div className="panelHeader"><div><span className="eyebrow">FASE DI PROGETTO</span><h2>Timeline</h2></div><span className="smallMuted">61% del tempo trascorso</span></div>
          <div className="phaseTrack">
            {[['Incarico',100],['Rilievo',100],['Concept',100],['Esecutivo',72],['Cantiere',18],['Consegna',0]].map(([label,val])=><div key={label as string}><span>{label}</span><i><b style={{width:`${val}%`}}/></i></div>)}
          </div>
        </section>

        <section className="panel">
          <div className="panelHeader"><div><span className="eyebrow">PRIORITÀ</span><h2>Da fare adesso</h2></div><Link href="/attivita">Vedi tutte</Link></div>
          <div className="focusTasks"><div><i className="urgentDot"/><span><b>Conferma finiture bagno</b><small>Entro oggi</small></span></div><div><i/><span><b>Invia revisione tavole</b><small>Domani · ore 10:00</small></span></div><div><i/><span><b>Carica verbale impianti</b><small>12 agosto</small></span></div></div>
        </section>
      </div>

      <div className="projectOverviewGrid secondRow">
        <section className="panel">
          <div className="panelHeader"><div><span className="eyebrow">DOCUMENTI</span><h2>Ultimi file</h2></div><Link href="/documenti">Apri archivio</Link></div>
          <div className="documentList"><div><span>PDF</span><p><b>Capitolato serramenti.pdf</b><small>18 min fa · Giulia</small></p></div><div><span>DWG</span><p><b>Tavola A12 - Cucina.dwg</b><small>Oggi · Andrea</small></p></div><div><span>JPG</span><p><b>Render cucina v3.jpg</b><small>Oggi · Cliente approvato</small></p></div></div>
        </section>
        <section className="panel">
          <div className="panelHeader"><div><span className="eyebrow">ATTIVITÀ RECENTI</span><h2>Cosa è successo</h2></div></div>
          <div className="timeline compactTimeline"><div><i></i><p><strong>Render cucina approvato</strong><span>Cliente Elena Rossi</span><small>22 min fa</small></p></div><div><i></i><p><strong>Computo aggiornato</strong><span>Andrea · +3 lavorazioni</span><small>1 ora fa</small></p></div><div><i></i><p><strong>Nuova nota sopralluogo</strong><span>Impianto elettrico</span><small>3 ore fa</small></p></div></div>
        </section>
      </div>
    </div>
  </AppChrome>
}
