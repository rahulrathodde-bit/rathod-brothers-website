import { requireUser } from '@/lib/auth';
import { formatTime } from '@/lib/date';
import { q } from '@/lib/db';

export default async function Activity() {
  await requireUser('admin');
  const rows = await q<{ id: string; user_email: string; action: string; detail: string; at: Date }>('select * from audit_log order by id desc limit 200');
  return (
    <>
      <h1 className="text-4xl">Activity</h1>
      <p className="mt-3">The last 200 changes made in the dashboard.</p>
      <ul className="mt-7 bg-white">{rows.map((r) => <li key={r.id} className="border-b border-line p-4"><b className="text-navy">{r.action}</b>{r.detail && `: ${r.detail}`}<br />{r.user_email}, {formatTime(r.at)}</li>)}{!rows.length && <li className="p-6">No changes yet.</li>}</ul>
    </>
  );
}
