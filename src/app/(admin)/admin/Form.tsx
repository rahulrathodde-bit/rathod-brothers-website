'use client';

import { startTransition, useActionState, type ReactNode } from 'react';
import type { Result } from './actions';

/** Runs a dashboard action, keeps what was typed when there is a mistake, and shows the outcome. */
export function Form({ action, submit, children, className = 'space-y-5' }: { action: (s: Result, fd: FormData) => Promise<Result>; submit: string; children: ReactNode; className?: string }) {
  const [state, run, pending] = useActionState(action, {});
  return (
    <form action={run} onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => run(fd)); }} className={className}>
      {children}
      {state.error && <p role="alert" className="border-l-4 border-error bg-white p-4 font-medium text-error">{state.error}</p>}
      {state.done && <p role="status" className="border-l-4 border-[#1b7f4b] bg-white p-4 font-medium">{state.done}</p>}
      <button className="btn-navy disabled:opacity-60" disabled={pending}>{pending ? 'Saving' : submit}</button>
    </form>
  );
}
