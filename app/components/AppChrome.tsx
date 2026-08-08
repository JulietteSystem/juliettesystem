"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { logout } from "@/lib/auth/actions";

const nav = [
  ["workspace", "⌂", "Workspace", "/workspace"],
  ["progetti", "▦", "Progetti", "/progetti"],
  ["attivita", "✓", "Attività", "/attivita"],
  ["calendario", "□", "Calendario", "/calendario"],
  ["documenti", "▤", "Documenti", "/documenti"],
  ["clienti", "○", "Clienti", "/clienti"],
  ["team", "◎", "Team", "/team"],
] as const;

const searchItems = [
  { label: "Villa Aurora", meta: "Progetto · Firenze", href: "/progetti/villa-aurora", type: "Progetto" },
  { label: "Elena Rossi", meta: "Cliente · Villa Aurora", href: "/clienti/elena-rossi", type: "Cliente" },
  { label: "Capitolato serramenti.pdf", meta: "Documento · Villa Aurora", href: "/documenti/capitolato-serramenti", type: "Documento" },
  { label: "Conferma finiture bagno", meta: "Attività · Oggi", href: "/attivita", type: "Attività" },
  { label: "Giulia Nicolini", meta: "Team · Amministratore", href: "/team/giulia-nicolini", type: "Team" },
  { label: "Sopralluogo Casa Livia", meta: "Calendario · 11 agosto", href: "/calendario", type: "Evento" },
];

export default function AppChrome({ active, children }: { active: string; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("juliette-theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    window.localStorage.setItem("juliette-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setNewOpen(false);
        setNotificationsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return searchItems;
    return searchItems.filter((item) => `${item.label} ${item.meta} ${item.type}`.toLowerCase().includes(normalized));
  }, [query]);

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
        </nav>

        <div className="sidebarBottom">
          <Link className={`navItem ${active === "impostazioni" ? "active" : ""}`} href="/workspace"><span>⚙</span> Impostazioni</Link>
          <form action={logout}>
            <button type="submit" className="navItem logoutButton"><span>↗</span> Esci</button>
          </form>
          <Link className="profileMini" href="/team/giulia-nicolini">
            <div className="avatar">GN</div>
            <div><strong>Giulia</strong><small>Amministratore</small></div>
          </Link>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <button className="searchBox searchButton" onClick={() => setSearchOpen(true)}>
            <span>⌕</span><span>Cerca progetti, documenti, clienti...</span><kbd>⌘ K</kbd>
          </button>
          <div className="topActions">
            <button className="iconButton" aria-label="Tema" onClick={() => setDark((value) => !value)}>{dark ? "☀" : "◔"}</button>
            <div className="floatingWrap">
              <button className="iconButton notificationButton" aria-label="Notifiche" onClick={() => setNotificationsOpen((value) => !value)}>◌<i /></button>
              {notificationsOpen && <div className="popover notificationsPopover">
                <div className="popoverTitle"><span>NOTIFICHE</span><b>3 nuove</b></div>
                <Link href="/progetti/villa-aurora"><strong>Render cucina approvato</strong><small>Villa Aurora · 22 min fa</small></Link>
                <Link href="/attivita"><strong>Scadenza oggi</strong><small>Conferma finiture bagno</small></Link>
                <Link href="/documenti"><strong>Nuovo documento</strong><small>Capitolato serramenti.pdf</small></Link>
              </div>}
            </div>
            <div className="floatingWrap">
              <button className="primaryButton" onClick={() => setNewOpen((value) => !value)}>＋ Nuovo</button>
              {newOpen && <div className="popover newPopover">
                <div className="popoverTitle"><span>CREA</span></div>
                <Link href="/progetti">＋ Nuovo progetto</Link>
                <Link href="/clienti">＋ Nuovo cliente</Link>
                <Link href="/attivita">＋ Nuova attività</Link>
                <Link href="/documenti">＋ Carica documento</Link>
                <Link href="/calendario">＋ Nuovo evento</Link>
              </div>}
            </div>
          </div>
        </header>
        {children}
      </section>

      {searchOpen && <div className="commandBackdrop" onMouseDown={() => setSearchOpen(false)}>
        <div className="commandPalette" onMouseDown={(event) => event.stopPropagation()}>
          <div className="commandSearch"><span>⌕</span><input autoFocus placeholder="Cerca in JulietteSystem..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>ESC</kbd></div>
          <div className="commandLabel">RISULTATI</div>
          <div className="commandResults">
            {results.length ? results.map((item) => <Link href={item.href} key={`${item.type}-${item.label}`} onClick={() => setSearchOpen(false)}>
              <span className="resultIcon">{item.type.slice(0,1)}</span><span><strong>{item.label}</strong><small>{item.meta}</small></span><em>{item.type}</em>
            </Link>) : <div className="emptyCommand">Nessun risultato. Prova con un altro termine.</div>}
          </div>
          <div className="commandFooter"><span>↑↓ naviga</span><span>↵ apri</span><span>⌘K cerca ovunque</span></div>
        </div>
      </div>}
    </main>
  );
}
