"use client";

import { useActionState, useEffect, useState } from "react";
import { createDocumentRecord } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

export default function NewDocumentButton() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createDocumentRecord, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="primaryButton" onClick={() => setOpen(true)}>
        ＋ Carica documento
      </button>
      <FormModal open={open} title="Carica documento" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <label>
            Nome file
            <input name="name" required placeholder="Capitolato serramenti.pdf" />
          </label>
          <label>
            Tipo
            <input name="file_type" placeholder="PDF" />
          </label>
          <label>
            Progetto
            <input name="project_name" placeholder="Villa Aurora" />
          </label>
          <label>
            Versione
            <input name="version" defaultValue="v1" />
          </label>
          <label>
            Autore
            <input name="author_name" placeholder="Giulia Nicolini" />
          </label>
          <label>
            Dimensione
            <input name="file_size" placeholder="4,2 MB" />
          </label>
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Salvataggio..." : "Registra documento"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
