"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    null
  );

  return (
    <form
      action={formAction}
      className="mx-auto mt-10 max-w-sm rounded-photo border border-line bg-white p-8"
    >
      <h1 className="font-display text-2xl font-extrabold text-ink">
        Staff login
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Enter the admin password to see signups and messages.
      </p>
      <input
        type="password"
        name="password"
        required
        autoFocus
        aria-label="Admin password"
        autoComplete="current-password"
        className="mt-6 w-full rounded-control border border-ink/50 bg-white px-4 py-2.5 text-ink"
      />
      {state?.error ? (
        <p className="mt-2 text-sm font-medium text-error">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-4 w-full rounded-control bg-spark px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-spark-bright disabled:opacity-60"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
