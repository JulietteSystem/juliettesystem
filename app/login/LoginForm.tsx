"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type AuthActionState } from "@/lib/auth/actions";

const initialState: AuthActionState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form className="loginForm" action={formAction}>
      <label>
        Email
        <input name="email" type="email" placeholder="nome@azienda.it" required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" placeholder="••••••••" required autoComplete="current-password" />
      </label>
      <div className="loginMeta">
        <label className="remember">
          <input type="checkbox" name="remember" /> Ricordami
        </label>
        <a href="#">Password dimenticata?</a>
      </div>
      {state.error ? <p className="loginError">{state.error}</p> : null}
      <button className="loginButton" type="submit" disabled={pending}>
        {pending ? "Accesso in corso..." : "Accedi"}
      </button>
    </form>
  );
}
