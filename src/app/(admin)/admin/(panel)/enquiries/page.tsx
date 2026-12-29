import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { formatTime } from '@/lib/date';
import { q } from '@/lib/db';
import { formLabels, type Enquiry } from '@/lib/enquiries';
import { isFormName } from '@/lib/forms';

const statuses = { new: 'New', in_progress: 'In progress', closed: 'Closed', spam: 'Spam' };
const PAGE = 50;

export default async function Enquiries({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireUser();
  const s = await searchParams;
  const form = isFormName(s.form) ? s.form : '';
  const status = s.status && s.status in statuses ? s.status : '';
  const find = String(s.q ?? '').trim().slice(0, 80);
  const page = Math.max(1, Math.floor(Number(s.page)) || 1);
  const rows = await q<Enquiry & { total: number }>(
    `select *, count(*) over ()::int as total from enquiries
     where ($1 = '' or form = $1) and (case when $2 = '' then status <> 'spam' else status = $2 end)
       and ($3 = '' or strpos(lower(ref || ' ' || name || ' ' || phone || ' ' || email), lower($3)) > 0)
     order by created_at desc limit ${PAGE} offset $4`, [form, status, find, (page - 1) * PAGE]);
  const total = rows[0]?.total ?? 0;
  const link = (p: number) => `/admin/enquiries?${new URLSearchParams({ form, status, q: find, page: String(p) })}`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-4xl">Enquiries</h1><a className="btn-line text-navy" href="/admin/export">Download for Excel</a></div>
      <form className="mt-7 flex flex-wrap items-end gap-3">
        <label>Form<select name="form" defaultValue={form} className="field mt-1"><option value="">All</option>{Object.entries(formLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label>Status<select name="status" defaultValue={status} className="field mt-1"><option value="">All except spam</option>{Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label>Name, phone, email or reference<input name="q" defaultValue={find} className="field mt-1" /></label>
        <button className="btn-navy">Show</button>
      </form>
      <div className="mt-6 overflow-x-auto bg-white">
        <table className="w-full min-w-[46rem] text-left">
          <thead><tr className="border-b border-line">{['Reference', 'Name', 'Form', 'Mobile', 'Received', 'Status'].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((e) => <tr key={e.id} className={`border-b border-line ${e.status === 'new' ? 'font-semibold' : ''}`}><td className="p-3"><Link className="link" href={`/admin/enquiries/${e.id}`}>{e.ref}</Link></td><td className="p-3">{e.name}</td><td className="p-3">{formLabels[e.form]}</td><td className="p-3 whitespace-nowrap">{e.phone}</td><td className="p-3">{formatTime(e.created_at)}</td><td className="p-3">{statuses[e.status as keyof typeof statuses]}</td></tr>)}
            {!rows.length && <tr><td colSpan={6} className="p-6">No enquiries match. Change the choices above to see more.</td></tr>}
          </tbody>
        </table>
      </div>
      {total > PAGE && <p className="mt-5 flex items-center gap-5">{page > 1 && <Link className="link" href={link(page - 1)}>Newer</Link>}<span>Page {page} of {Math.ceil(total / PAGE)}</span>{page * PAGE < total && <Link className="link" href={link(page + 1)}>Older</Link>}</p>}
    </>
  );
}
