import Link from 'next/link';
import type { ReactNode } from 'react';
import { contentTypes } from '@/cms/schema';
import { Logo } from '@/components/Logo';
import { requireUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { logout } from '../actions';

export default async function Panel({ children }: { children: ReactNode }) {
  const u = await requireUser();
  const [{ n }] = await q<{ n: number }>("select count(*)::int as n from enquiries where status = 'new'");
  const a = 'block px-3 py-2 hover:bg-white/10';
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[17rem_1fr]">
      <aside className="bg-navy-deep p-5 text-white">
        <Link href="/admin"><Logo name="Rathod Brothers" light /></Link>
        <details className="mt-5 lg:hidden"><summary className="min-h-12 cursor-pointer py-3 font-semibold">Dashboard menu</summary>{menu()}</details>
        <div className="mt-6 hidden lg:block">{menu()}</div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
  function menu() {
    return (
      <nav aria-label="Dashboard">
        <Link className={a} href="/admin">Overview</Link>
        <Link className={a} href="/admin/enquiries">Enquiries{n > 0 && <span className="ml-2 bg-gold px-2 py-0.5 font-semibold text-navy-deep">{n} new</span>}</Link>
        <p className="mt-5 px-3 pb-1 text-white/70">Website content</p>
        {Object.entries(contentTypes).map(([k, t]) => <Link key={k} className={a} href={`/admin/content/${k}`}>{t.label}</Link>)}
        <Link className={a} href="/admin/media">Photo library</Link>
        <p className="mt-5 px-3 pb-1 text-white/70">Administration</p>
        {u.role === 'admin' && <><Link className={a} href="/admin/settings">Settings</Link><Link className={a} href="/admin/users">Users</Link><Link className={a} href="/admin/activity">Activity</Link></>}
        <Link className={a} href="/admin/account">My password</Link>
        <a className={a} href="/" target="_blank">View website</a>
        <form action={logout}><button className={`${a} w-full text-left`}>Sign out ({u.name})</button></form>
      </nav>
    );
  }
}
