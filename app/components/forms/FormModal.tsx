"use client";

import { useEffect, useRef } from "react";
import type { ActionState } from "@/lib/db/actions";

type FormModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  state?: ActionState;
};

export default function FormModal({ open, title, onClose, children, state }: FormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawerBackdrop" onMouseDown={onClose}>
      <aside
        className="detailDrawer formDrawer"
        ref={dialogRef}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <button type="button" className="drawerClose" onClick={onClose}>
          ×
        </button>
        <span className="eyebrow">NUOVO</span>
        <h2>{title}</h2>
        {state?.error ? <p className="loginError">{state.error}</p> : null}
        {state?.success ? <p className="formSuccess">{state.success}</p> : null}
        {children}
      </aside>
    </div>
  );
}
