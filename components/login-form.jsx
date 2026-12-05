"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, { message: "" });

  return (
    <CardContent className="px-6 pb-6 sm:px-8">
      <form action={formAction} className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="username">
            Username
          </label>
          <input
            autoComplete="username"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100"
            id="username"
            name="username"
            placeholder="Enter your username"
            required
            type="text"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            autoComplete="current-password"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-700 focus:ring-4 focus:ring-slate-100"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
            type="password"
          />
        </div>

        {state.message ? (
          <p aria-live="polite" className="text-sm text-destructive" role="alert">
            {state.message}
          </p>
        ) : null}

        <Button
          className="h-11 w-full rounded-lg bg-[#f5c400] font-semibold text-slate-950 hover:bg-[#e7b800]"
          disabled={pending}
          type="submit"
        >
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </CardContent>
  );
}
