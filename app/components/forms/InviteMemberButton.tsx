"use client";

import { useActionState, useEffect, useState } from "react";
import { inviteTeamMember } from "@/lib/db/actions";
import type { ActionState } from "@/lib/db/actions";
import FormModal from "./FormModal";

const initialState: ActionState = {};

export default function InviteMemberButton() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(inviteTeamMember, initialState);

  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => setOpen(false), 600);
      return () => clearTimeout(timer);
    }
  }, [state.success]);

  return (
    <>
      <button type="button" className="primaryButton" onClick={() => setOpen(true)}>
        ＋ Invita persona
      </button>
      <FormModal open={open} title="Invita persona" onClose={() => setOpen(false)} state={state}>
        <form action={formAction} className="stackForm">
          <label>
            Nome
            <input name="display_name" required placeholder="Andrea Rinaldi" />
          </label>
          <label>
            Email
            <input name="email" type="email" required placeholder="andrea@example.it" />
          </label>
          <label>
            Ruolo
            <input name="role_title" placeholder="Project Manager" />
          </label>
          <label>
            Città
            <input name="city" placeholder="Firenze" />
          </label>
          <input type="hidden" name="project_slug" value="villa-aurora" />
          <button type="submit" className="primaryButton drawerAction" disabled={pending}>
            {pending ? "Invio..." : "Invia invito"}
          </button>
        </form>
      </FormModal>
    </>
  );
}
