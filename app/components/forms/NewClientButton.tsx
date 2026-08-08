"use client";

import { useActionState, useEffect, useState } from "react";
import { createClientRecord } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

export default function NewClientButton() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createClientRecord, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="primaryButton" onClick={() => setOpen(true)}>
        ＋ Nuovo cliente
      </button>
      <FormModal open={open} title="Nuovo cliente" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <label>
            Nome
            <input name="name" required placeholder="Elena Rossi" />
          </label>
          <label>
            Tipologia
            <input name="subtitle" placeholder="Cliente privato · Ristrutturazione" />
          </label>
          <label>
            Città
            <input name="city" placeholder="Firenze" />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="nome@example.it" />
          </label>
          <label>
            Telefono
            <input name="phone" placeholder="+39 333 000 0000" />
          </label>
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Salvataggio..." : "Crea cliente"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
