import { requireUser } from '@/lib/auth';
import { formatTime } from '@/lib/date';
import { q } from '@/lib/db';
import { describe, formLabels, type Enquiry } from '@/lib/enquiries';

// A leading = + - or @ would run as a formula when the file is opened in Excel. Phone numbers keep their plus sign.
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) && !/^\+?[\d\s()-]+$/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

export async function GET() {
  await requireUser();
  const rows = await q<Enquiry>("select * from enquiries where status <> 'spam' order by created_at desc");
  const lines = [['Reference', 'Received', 'Form', 'Status', 'Name', 'Mobile', 'Email', 'Details', 'Notes'], ...rows.map((e) => [e.ref, formatTime(e.created_at), formLabels[e.form], e.status.replace('_', ' '), e.name, e.phone, e.email, describe(e.form, e.data).map(([k, v]) => `${k}: ${v}`).join('; '), e.notes])];
  return new Response('\uFEFF' + lines.map((l) => l.map(cell).join(',')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="enquiries.csv"', 'Cache-Control': 'no-store' } });
}
