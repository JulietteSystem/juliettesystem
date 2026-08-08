"use client";

import { useState } from "react";
import type { DocumentListItem } from "@/lib/db/types";
import NewDocumentButton from "../components/forms/NewDocumentButton";

export default function DocumentiClient({ docs }: { docs: DocumentListItem[] }) {
  const [selected, setSelected] = useState<DocumentListItem | null>(null);

  return (
    <>
      <div className="page genericPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">DOCUMENTI</span>
            <h1>Ogni file nel suo contesto.</h1>
            <p>Versioni, progetto e aggiornamenti senza cartelle impossibili da ricordare.</p>
          </div>
          <NewDocumentButton />
        </div>
        <section className="panel">
          <div className="documentTableHeader">
            <span>Nome</span>
            <span>Progetto</span>
            <span>Tipo</span>
            <span>Aggiornato</span>
          </div>
          {docs.map((doc) => (
            <button
              className="documentTableRow documentRowButton"
              key={doc.id}
              type="button"
              onClick={() => setSelected(doc)}
            >
              <b>{doc.name}</b>
              <span>{doc.project}</span>
              <span className="fileType">{doc.type}</span>
              <span>{doc.updated}</span>
            </button>
          ))}
        </section>
      </div>

      {selected ? (
        <div className="drawerBackdrop" onMouseDown={() => setSelected(null)}>
          <aside className="detailDrawer documentDrawer" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="drawerClose" onClick={() => setSelected(null)}>
              ×
            </button>
            <div className="docPreview">
              <span>{selected.type}</span>
              <i /><i /><i /><i />
            </div>
            <span className="eyebrow">DOCUMENTO</span>
            <h2>{selected.name}</h2>
            <p className="drawerProject">{selected.project}</p>
            <div className="drawerInfo">
              <span><small>VERSIONE</small><b>{selected.version}</b></span>
              <span><small>DIMENSIONE</small><b>{selected.size}</b></span>
              <span><small>AUTORE</small><b>{selected.author}</b></span>
              <span><small>AGGIORNATO</small><b>{selected.updated}</b></span>
            </div>
            <div className="drawerSection">
              <small>CRONOLOGIA VERSIONI</small>
              <p><b>{selected.version}</b> · versione corrente</p>
              <p>v precedente · approvata</p>
              <p>v iniziale · caricamento</p>
            </div>
            <div className="drawerActions">
              <button type="button" className="softButton">Scarica</button>
              <button type="button" className="primaryButton">Apri documento</button>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
