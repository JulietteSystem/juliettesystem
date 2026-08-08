"use client";

import { useActionState, useEffect, useState } from "react";
import { createActivityRecord } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

export default function NewActivityButton() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createActivityRecord, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="primaryButton" onClick={() => setOpen(true)}>
        ＋ Nuova attività
      </button>
      <FormModal open={open} title="Nuova attività" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <label>
            Titolo
            <input name="title" required placeholder="Conferma finiture bagno" />
          </label>
          <label>
            Progetto
            <input name="project_name" placeholder="Villa Aurora" />
          </label>
          <label>
            Scadenza
            <input name="due_date" type="date" />
          </label>
          <label>
            Priorità
            <select name="priority" defaultValue="Media">
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Bassa">Bassa</option>
            </select>
          </label>
          <label>
            Assegnatario
            <input name="assignee_name" placeholder="Giulia Nicolini" />
          </label>
          <label>
            Note
            <textarea name="description" rows={3} placeholder="Dettagli dell'attività" />
          </label>
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Salvataggio..." : "Crea attività"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
