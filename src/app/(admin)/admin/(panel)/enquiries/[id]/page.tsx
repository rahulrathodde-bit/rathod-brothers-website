import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { waLink } from '@/lib/content';
import { formatTime } from '@/lib/date';
import { q } from '@/lib/db';
import { describe, formLabels, type Enquiry } from '@/lib/enquiries';
import { deleteEnquiry, resendEmail, updateEnquiry } from '../../../actions';

export default async function EnquiryPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const u = await requireUser();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [e] = await q<Enquiry>('select * from enquiries where id = $1', [id]);
  if (!e) notFound();
  const { saved } = await searchParams;
  const digits = e.phone.replace(/\D/g, '');
  const number = digits.length === 10 ? `91${digits}` : digits.replace(/^0(\d{10})$/, '91$1');
  const mail = { sent: 'Email sent to the team.', pending: 'Email is being sent.', failed: 'The email could not be sent.', 'not set up': 'Outgoing email is not set up, so no email was sent.', skipped: 'No email was sent because this looked like spam.' }[e.notify_status];
  return (
    <>
      <Link className="link" href="/admin/enquiries">All enquiries</Link>
      <h1 className="mt-4 text-4xl">{e.name}</h1>
      <p className="mt-2">{formLabels[e.form]} enquiry {e.ref}, received {formatTime(e.created_at)}. The visitor used {{ en: 'English', hi: 'Hindi', kn: 'Kannada' }[e.locale]} and agreed to be contacted.</p>
      {saved && <p role="status" className="mt-5 border-l-4 border-[#1b7f4b] bg-white p-4">Saved.</p>}
      <div className="mt-7 grid gap-6 xl:grid-cols-2">
        <section className="bg-white p-6">
          <dl>{describe(e.form, e.data).map(([k, v]) => <div key={k} className="border-b border-line py-3 sm:grid sm:grid-cols-[12rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="whitespace-pre-wrap break-words">{v}</dd></div>)}</dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-navy" href={`tel:+${number}`}>Call</a>
            <a className="btn-line text-navy" target="_blank" rel="noopener" href={waLink(number, `Hello ${e.name}, this is Rathod Brothers about your enquiry ${e.ref}.`)}>WhatsApp</a>
            {e.email && <a className="btn-line text-navy" href={`mailto:${e.email}?subject=${encodeURIComponent(`Your enquiry ${e.ref}`)}`}>Email</a>}
          </div>
        </section>
        <section className="bg-white p-6">
          <form action={updateEnquiry} className="space-y-5">
            <input type="hidden" name="id" value={e.id} />
            <label className="block font-semibold">Status<select name="status" defaultValue={e.status} className="field mt-1 font-normal"><option value="new">New</option><option value="in_progress">In progress</option><option value="closed">Closed</option><option value="spam">Spam</option></select></label>
            <label className="block font-semibold">Notes for the team<textarea name="notes" rows={6} defaultValue={e.notes} className="field mt-1 font-normal" /></label>
            <button className="btn-navy">Save</button>
          </form>
          <div className="mt-8 border-t border-line pt-5"><p>{mail}</p>{e.notify_status !== 'sent' && <form action={resendEmail} className="mt-3"><input type="hidden" name="id" value={e.id} /><button className="link">Send the email now</button></form>}</div>
          {u.role === 'admin' && <details className="mt-5 border-t border-line pt-5"><summary className="cursor-pointer">Delete this enquiry</summary><form action={deleteEnquiry} className="mt-3"><input type="hidden" name="id" value={e.id} /><p className="mb-3">Use this when someone asks for their details to be removed. It cannot be undone.</p><button className="btn bg-error text-white">Delete permanently</button></form></details>}
        </section>
      </div>
    </>
  );
}
