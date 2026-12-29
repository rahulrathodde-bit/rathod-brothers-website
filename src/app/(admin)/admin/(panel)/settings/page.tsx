import { settingFields } from '@/cms/schema';
import { requireUser } from '@/lib/auth';
import { getSettings } from '@/lib/content';
import { saveSettings } from '../../actions';
import { Form } from '../../Form';

export default async function Settings() {
  await requireUser('admin');
  const s = await getSettings();
  return (
    <>
      <h1 className="text-4xl">Settings</h1>
      <p className="mt-3">Outgoing email is {process.env.SMTP_HOST ? 'set up on the server.' : 'not set up. Enquiries are saved here, but no email is sent. See the handover guide.'}</p>
      <div className="mt-7 max-w-3xl bg-white p-6"><Form action={saveSettings} submit="Save settings">
        {settingFields.map((f) => <label key={f.key} className="block font-semibold">{f.label}<input name={f.key} defaultValue={s[f.key] ?? ''} className="field mt-1 font-normal" />{f.help && <span className="mt-1 block font-normal text-ink/80">{f.help}</span>}</label>)}
      </Form></div>
    </>
  );
}
