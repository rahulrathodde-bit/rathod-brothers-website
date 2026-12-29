import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { formLabels, type Enquiry } from '@/lib/enquiries';
import { formatTime } from '@/lib/date';

export default async function Overview({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  await requireUser();
  const { denied } = await searchParams;
  const [counts, latest, drafts, stock, failed] = await Promise.all([
    q<{ form: keyof typeof formLabels; n: number; fresh: number }>("select form, count(*)::int as n, count(*) filter (where status = 'new')::int as fresh from enquiries where status <> 'spam' and created_at > now() - interval '30 days' group by form order by n desc"),
    q<Enquiry>("select * from enquiries where status <> 'spam' order by created_at desc limit 8"),
    q<{ id: string; type: string; name: string }>("select id, type, coalesce(nullif(data->'en'->>'name', ''), slug) as name from entries where status = 'draft' order by type, position"),
    q<{ n: number }>('select count(*)::int as n from media where placeholder'),
    q<{ n: number }>("select count(*)::int as n from enquiries where notify_status in ('failed', 'not set up') and status = 'new'"),
  ]);
  return (
    <>
      <h1 className="text-4xl">Overview</h1>
      {denied && <p role="alert" className="mt-5 border-l-4 border-error bg-white p-4">Only administrators can open that page.</p>}
      {failed[0].n > 0 && <p className="mt-5 border-l-4 border-error bg-white p-4">{failed[0].n} new {failed[0].n === 1 ? 'enquiry was' : 'enquiries were'} saved but no email was sent. Check the outgoing email setup, or answer from the enquiry list.</p>}
      <section className="mt-8 bg-white p-6">
        <h2 className="text-2xl">Enquiries in the last 30 days</h2>
        {counts.length === 0 ? <p className="mt-3">None yet. New enquiries from the website will appear here.</p> : (
          <table className="mt-4 w-full max-w-lg text-left"><thead><tr className="border-b border-line"><th className="py-2">Form</th><th>Received</th><th>Not yet answered</th></tr></thead>
            <tbody>{counts.map((c) => <tr key={c.form} className="border-b border-line"><td className="py-2">{formLabels[c.form]}</td><td>{c.n}</td><td>{c.fresh}</td></tr>)}</tbody></table>
        )}
      </section>
      {latest.length > 0 && (
        <section className="mt-6 bg-white p-6">
          <h2 className="text-2xl">Latest</h2>
          <ul className="mt-3">{latest.map((e) => <li key={e.id} className="border-b border-line"><Link className="flex flex-wrap justify-between gap-x-6 py-3 hover:underline" href={`/admin/enquiries/${e.id}`}><span><b>{e.name}</b>, {formLabels[e.form]} ({e.ref})</span><span>{formatTime(e.created_at)}</span></Link></li>)}</ul>
        </section>
      )}
      <section className="mt-6 bg-white p-6">
        <h2 className="text-2xl">Waiting for you</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {drafts.map((d) => <li key={d.id}><Link className="link" href={`/admin/content/${d.type}/${d.id}`}>{d.name}</Link> is a draft and not on the website.</li>)}
          {stock[0].n > 0 && <li>{stock[0].n} stock photos are in the <Link className="link" href="/admin/media">photo library</Link>. Replace them with your own when you can.</li>}
        </ul>
      </section>
    </>
  );
}
