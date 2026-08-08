import Link from "next/link";
import AppChrome from "../../components/AppChrome";

export default function TeamMemberPage(){
  return <AppChrome active="team">
    <div className="page memberPage">
      <div className="projectBreadcrumb"><Link href="/team">Team</Link><span>›</span><b>Giulia Nicolini</b></div>
      <div className="memberHero">
        <div className="memberIdentity"><div className="memberAvatarLarge">GN</div><div><span className="eyebrow">PROFILO TEAM</span><h1>Giulia Nicolini</h1><p>Amministratore · Creative Director</p></div></div>
        <button className="softButton">Modifica profilo</button>
      </div>

      <div className="memberMetrics">
        <div><span>Progetti attivi</span><strong>6</strong><small>2 in consegna questo mese</small></div>
        <div><span>Attività aperte</span><strong>14</strong><small>3 ad alta priorità</small></div>
        <div><span>Documenti recenti</span><strong>18</strong><small>7 negli ultimi 7 giorni</small></div>
        <div><span>Disponibilità</span><strong>68%</strong><small>Questa settimana</small></div>
      </div>

      <div className="memberGrid">
        <section className="panel">
          <div className="panelHeader"><div><span className="eyebrow">PROGETTI</span><h2>Assegnazioni attive</h2></div><Link href="/progetti">Vedi tutti</Link></div>
          <div className="memberProjects">
            <Link href="/progetti/villa-aurora"><span>VA</span><div><b>Villa Aurora</b><small>Creative direction · 72%</small></div><em>18 ago</em></Link>
            <Link href="/progetti"><span>CL</span><div><b>Casa Livia</b><small>Interior design · 48%</small></div><em>22 ago</em></Link>
            <Link href="/progetti"><span>N12</span><div><b>Studio N12</b><small>Coordinamento · 31%</small></div><em>29 ago</em></Link>
          </div>
        </section>
        <section className="panel">
          <div className="panelHeader"><div><span className="eyebrow">OGGI</span><h2>Agenda personale</h2></div><Link href="/calendario">Calendario</Link></div>
          <div className="personalAgenda"><div><b>09:30</b><span>Riunione Villa Aurora<small>Cliente + team progetto</small></span></div><div><b>12:00</b><span>Revisione tavole esecutive<small>Con Andrea</small></span></div><div><b>16:00</b><span>Verifica materiali Casa Livia<small>Campioni cucina</small></span></div></div>
        </section>
      </div>
    </div>
  </AppChrome>
}
