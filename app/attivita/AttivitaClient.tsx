"use client";

import { useState } from "react";
import type { TaskListItem } from "@/lib/db/types";
import NewActivityButton from "../components/forms/NewActivityButton";

export default function AttivitaClient({ tasks }: { tasks: TaskListItem[] }) {
  const [selected, setSelected] = useState<TaskListItem | null>(null);

  return (
    <>
      <div className="page genericPage">
        <div className="pageTitleRow">
          <div>
            <span className="eyebrow">ATTIVITÀ</span>
            <h1>Il lavoro da fare, senza rumore.</h1>
            <p>Priorità, responsabilità e scadenze in una vista semplice.</p>
          </div>
          <NewActivityButton />
        </div>
        <section className="panel">
          <div className="taskBoardHeader">
            <span>Attività</span>
            <span>Progetto</span>
            <span>Scadenza</span>
            <span>Priorità</span>
          </div>
          {tasks.map((task) => (
            <button
              className="taskBoardRow taskBoardButton"
              key={task.id}
              type="button"
              onClick={() => setSelected(task)}
            >
              <label onClick={(event) => event.stopPropagation()}>
                <input type="checkbox" readOnly />
                <b>{task.title}</b>
              </label>
              <span>{task.project}</span>
              <span>{task.due}</span>
              <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
            </button>
          ))}
        </section>
      </div>

      {selected ? (
        <div className="drawerBackdrop" onMouseDown={() => setSelected(null)}>
          <aside className="detailDrawer" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="drawerClose" onClick={() => setSelected(null)}>
              ×
            </button>
            <span className="eyebrow">ATTIVITÀ</span>
            <h2>{selected.title}</h2>
            <p className="drawerProject">{selected.project}</p>
            <div className="drawerInfo">
              <span><small>SCADENZA</small><b>{selected.due}</b></span>
              <span><small>PRIORITÀ</small><b>{selected.priority}</b></span>
              <span><small>ASSEGNATA A</small><b>{selected.assignee}</b></span>
              <span><small>STATO</small><b>Da fare</b></span>
            </div>
            <div className="drawerSection">
              <small>DESCRIZIONE</small>
              <p>{selected.note}</p>
            </div>
            <div className="drawerSection">
              <small>CHECKLIST</small>
              <label><input type="checkbox" readOnly /> Verifica informazioni</label>
              <label><input type="checkbox" readOnly /> Condivisione con il cliente</label>
              <label><input type="checkbox" readOnly /> Archivia conferma</label>
            </div>
            <button type="button" className="primaryButton drawerAction">
              Segna come completata
            </button>
          </aside>
        </div>
      ) : null}
    </>
  );
}
