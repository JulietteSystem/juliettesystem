import Link from "next/link";

const features = [
  ["Progetti", "Tutto ciò che riguarda una commessa, in un unico spazio."],
  ["Attività", "Priorità, responsabilità e scadenze sempre visibili."],
  ["Documenti", "File, versioni e approvazioni collegati al progetto giusto."],
  ["Clienti", "Contatti, comunicazioni e storico senza informazioni sparse."],
  ["Agenda", "Impegni personali, team e progetto dentro lo stesso calendario."],
  ["Juliette AI", "Trova, riassume e suggerisce usando il contesto reale del lavoro."],
];

export default function LandingPage() {
  return (
    <main className="landing">
      <header className="landingNav">
        <Link href="/" className="landingBrand" aria-label="JulietteSystem home">
          <img src="/juliettesystem-logo.png" alt="" />
          <span>JulietteSystem</span>
        </Link>
        <nav>
          <a href="#prodotto">Prodotto</a>
          <a href="#per-chi">Per chi è</a>
          <a href="#accesso">Accesso anticipato</a>
        </nav>
        <Link className="navCta" href="/workspace">Apri la demo</Link>
      </header>

      <section className="landingHero">
        <div className="heroGlow heroGlowOne" />
        <div className="heroGlow heroGlowTwo" />
        <div className="heroCopy">
          <span className="heroKicker">IL WORKSPACE PER CHI PROGETTA, GESTISCE, COSTRUISCE</span>
          <h1>Il lavoro è complesso.<br/><em>Organizzarlo non dovrebbe esserlo.</em></h1>
          <p>JulietteSystem riunisce progetti, attività, documenti, clienti e scadenze in un unico sistema pensato per il lavoro reale.</p>
          <div className="heroActions">
            <Link className="heroPrimary" href="/workspace">Esplora JulietteSystem</Link>
            <a className="heroSecondary" href="#accesso">Richiedi accesso anticipato</a>
          </div>
          <div className="heroMicro">Organizza. Semplifica. Costruisci.</div>
        </div>

        <div className="productFrame" aria-label="Anteprima workspace JulietteSystem">
          <div className="frameTop">
            <div className="frameDots"><i/><i/><i/></div>
            <span>Workspace</span>
            <small>Demo interattiva</small>
          </div>
          <div className="frameBody">
            <aside className="miniSide">
              <div className="miniBrand"><img src="/juliettesystem-logo.png" alt=""/><b>Juliette</b></div>
              <span className="miniActive">Workspace</span><span>Progetti</span><span>Attività</span><span>Calendario</span><span>Documenti</span><span>Clienti</span>
            </aside>
            <section className="miniMain">
              <div className="miniTitle"><small>WORKSPACE</small><h3>Buongiorno, Giulia.</h3><p>Qui trovi ciò che richiede la tua attenzione oggi.</p></div>
              <div className="miniStats"><div><span>Progetti attivi</span><b>12</b></div><div><span>Attività</span><b>8</b></div><div><span>Da approvare</span><b>3</b></div></div>
              <div className="miniGrid">
                <div className="miniPanel"><small>PROGETTI RECENTI</small><div className="miniRows"><span/><span/><span/></div></div>
                <div className="miniPanel"><small>OGGI</small><div className="miniTasks"><span/><span/><span/></div></div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="trustStrip">
        <span>Un unico sistema.</span><span>Più ordine.</span><span>Più controllo.</span><span>Più tempo per ciò che conta.</span>
      </section>

      <section className="landingSection" id="prodotto">
        <div className="sectionIntro"><span>IL PRODOTTO</span><h2>Tutto il lavoro.<br/>Finalmente connesso.</h2><p>Non un altro gestionale da aggiungere alla lista. Un ambiente unico in cui ogni informazione è collegata al progetto giusto.</p></div>
        <div className="featureGrid">
          {features.map(([title, body], index) => <article className="featureCard" key={title}><i>{String(index+1).padStart(2,"0")}</i><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="audienceSection" id="per-chi">
        <div className="audienceText"><span>PER CHI È</span><h2>Pensato per chi trasforma idee in progetti reali.</h2></div>
        <div className="audienceList"><div><b>01</b><span>Studi di progettazione</span></div><div><b>02</b><span>Imprese di costruzioni</span></div><div><b>03</b><span>Direzione lavori</span></div><div><b>04</b><span>Interior designer</span></div></div>
      </section>

      <section className="ctaSection" id="accesso">
        <img src="/juliettesystem-logo.png" alt="Logo JulietteSystem"/>
        <span>ACCESSO ANTICIPATO</span>
        <h2>Stiamo costruendo un modo migliore di lavorare.</h2>
        <p>Entra tra i primi professionisti che proveranno JulietteSystem e contribuiranno a definirne il futuro.</p>
        <a className="heroPrimary" href="mailto:hello.juliettesystem@gmail.com?subject=Accesso%20anticipato%20JulietteSystem">Richiedi accesso</a>
      </section>

      <footer className="landingFooter"><div><b>JulietteSystem</b><span>Organizza. Semplifica. Costruisci.</span></div><small>© 2026 JulietteSystem · Versione demo</small></footer>
    </main>
  );
}
