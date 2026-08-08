"use client";

import { useActionState, useEffect, useState } from "react";
import { createProjectRecord } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

export default function NewProjectButton() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createProjectRecord, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="primaryButton" onClick={() => setOpen(true)}>
        ＋ Nuovo progetto
      </button>
      <FormModal open={open} title="Nuovo progetto" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <label>
            Nome progetto
            <input name="name" required placeholder="Villa Aurora" />
          </label>
          <label>
            Descrizione
            <input name="description" placeholder="Ristrutturazione completa" />
          </label>
          <label>
            Località
            <input name="location" placeholder="Firenze" />
          </label>
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Salvataggio..." : "Crea progetto"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
