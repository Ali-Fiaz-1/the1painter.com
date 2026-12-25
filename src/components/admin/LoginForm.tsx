"use client";
import { useActionState } from "react";
import { button, card, input, label } from "./ui";

export default function LoginForm({ action }: { action: (prev: string, form: FormData) => Promise<string> }) {
  const [error, submit, busy] = useActionState(action, "");
  return (
    <form action={submit} className={`${card} grid w-full max-w-sm gap-4`}>
      <h1 className="text-xl font-bold">Sign in</h1>
      <label className={label}>Username<input name="username" required autoComplete="username" className={input} /></label>
      <label className={label}>Password<input name="password" type="password" required autoComplete="current-password" className={input} /></label>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      <button disabled={busy} className={button}>Sign in</button>
    </form>
  );
}
