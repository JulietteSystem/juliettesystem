import Link from "next/link";
import type { ReactNode } from "react";

const nav = [
  ["workspace", "⌂", "Workspace", "/workspace"],
  ["progetti", "▦", "Progetti", "/progetti"],
  ["attivita", "✓", "Attività", "/attivita"],
  ["calendario", "□", "Calendario", "/calendario"],
  ["documenti", "▤", "Documenti", "/documenti"],
  ["clienti", "○", "Clienti", "/clienti"],
] as const;

export default function AppChrome({ active, children }: { active: string; children: ReactNode }) {
  return (
    <main className="appShell">
      <aside className="sidebar">
        <Link href="/" className="brandBlock">
          <img className="brandLogo" src="/juliettesystem-logo.png" alt="Logo JulietteSystem" />
          <div>
            <div className="brandName">JulietteSystem</div>
            <div className="brandPayoff">Organizza. Semplifica. Costruisci.</div>
          </div>
        </Link>

        <nav className="navList" aria-label="Navigazione principale">
          {nav.map(([key, icon, label, href]) => (
            <Link className={`navItem ${active === key ? "active" : ""}`} href={href} key={key}>
              <span>{icon}</span>{label}
            </Link>
          ))}
          <a className="navItem" href="#team"><span>◎</span> Team</a>
        </nav>

        <div className="sidebarBottom">
          <a className="navItem" href="#settings"><span>⚙</span> Impostazioni</a>
          <Link className="profileMini" href="/login">
            <div className="avatar">GN</div>
            <div><strong>Giulia</strong><small>Amministratore</small></div>
          </Link>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div className="searchBox">⌕ <span>Cerca progetti, documenti, clienti...</span><kbd>⌘ K</kbd></div>
          <div className="topActions">
            <button className="iconButton" aria-label="Notifiche">◔</button>
            <button className="primaryButton">＋ Nuovo</button>
          </div>
        </header>
        {children}
      </section>
    </main>
  );
}
