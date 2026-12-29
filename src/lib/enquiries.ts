import { ui, isUiKey } from '@/i18n/ui';
import { forms, type FormName } from './forms';
import { siteUrl } from './content';
import { q } from './db';
import { sendMail } from './mail';

export type Enquiry = {
  id: string; ref: string; form: FormName; name: string; phone: string; email: string; data: Record<string, string>;
  locale: string; status: string; notes: string; notify_status: string; created_at: Date;
};

export const formLabels: Record<FormName, string> = { general: 'General', travel: 'Travel', admission: 'Admission', partnership: 'Partnership', distribution: 'Distribution', visa: 'Visa', passport: 'Passport', event: 'Event' };

/** Label and value pairs in English for the dashboard, email and exports. */
export function describe(form: FormName, data: Record<string, string>): [string, string][] {
  const t = ui('en');
  return forms[form].filter((f) => data[f.name]).map((f) => {
    const v = data[f.name];
    const key = `o_${v}`;
    return [t(f.label), v === 'unsure' ? t('notSure') : f.options && isUiKey(key) ? t(key) : v];
  });
}

export async function notify(id: string) {
  const [e] = await q<Enquiry>('select * from enquiries where id = $1', [id]);
  // Visa, passport and event enquiries belong to the travel team.
  const box = ['visa', 'passport', 'event'].includes(e.form) ? 'travel' : e.form;
  const [to] = await q<{ value: string }>('select value from settings where key = $1', [`mail_${box}`]);
  const site = siteUrl();
  const status = await sendMail({
    to: to?.value ?? '',
    replyTo: e.email || undefined,
    subject: `${formLabels[e.form]} enquiry ${e.ref} from ${e.name}`,
    text: [`A new ${formLabels[e.form].toLowerCase()} enquiry came in through the website.`, '', ...describe(e.form, e.data).map(([k, v]) => `${k}: ${v}`), '', `Reference: ${e.ref}`, `Language used: ${{ en: 'English', hi: 'Hindi', kn: 'Kannada' }[e.locale]}`, `Open in the dashboard: ${site}/admin/enquiries/${e.id}`].join('\n'),
  });
  await q('update enquiries set notify_status = $2 where id = $1', [id, status]);
  return status;
}
