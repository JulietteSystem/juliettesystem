"use client";

import { useActionState, useEffect, useState } from "react";
import type { ClientDetail } from "@/lib/db/types";
import { updateClientRecord } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

type EditClientButtonProps = {
  client: ClientDetail;
};

export default function EditClientButton({ client }: EditClientButtonProps) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(updateClientRecord, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="softButton" onClick={() => setOpen(true)}>
        Modifica cliente
      </button>
      <FormModal open={open} title="Modifica cliente" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <input type="hidden" name="id" value={client.id} />
          <label>
            Nome
            <input name="name" required defaultValue={client.name} />
          </label>
          <label>
            Tipologia
            <input name="subtitle" defaultValue={client.subtitle} />
          </label>
          <label>
            Città
            <input name="city" defaultValue={client.city} />
          </label>
          <label>
            Email
            <input name="email" type="email" defaultValue={client.email} />
          </label>
          <label>
            Telefono
            <input name="phone" defaultValue={client.phone} />
          </label>
          <label>
            Note
            <textarea name="notes" rows={4} defaultValue={client.notes} />
          </label>
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Salvataggio..." : "Salva modifiche"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
