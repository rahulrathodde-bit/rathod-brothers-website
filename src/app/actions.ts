'use server';

import { after } from 'next/server';
import { isLocale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { getEntries, getSettings, waLink } from '@/lib/content';
import { q } from '@/lib/db';
import { describe, notify } from '@/lib/enquiries';
import { isFormName, validate } from '@/lib/forms';
import { visitorKey, withinLimit } from '@/lib/rate';

export type EnquiryState = { ok?: { ref: string; whatsapp: string }; errors?: Record<string, UiKey>; problem?: UiKey; values?: Record<string, string> };

export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries([...fd.entries()].filter((e): e is [string, string] => typeof e[1] === 'string'));
  const form = raw.form;
  const locale = isLocale(raw.locale) ? raw.locale : 'en';
  if (!isFormName(form)) return { problem: 'e_failed' };

  try {
    const names = async (type: string) => (await getEntries(type, 'en')).map((e) => e.name);
    const { values, errors } = validate(form, raw, {
      course: form === 'admission' ? await names('course') : [],
      product: form === 'distribution' ? await names('product') : [],
    });
    if (raw.consent !== 'yes') errors.consent = 'e_consent';
    if (Object.keys(errors).length) return { errors, problem: 'e_summary', values: raw };
    if (!(await withinLimit(`enquiry:${await visitorKey()}`, 6, 60))) return { problem: 'e_limit', values: raw };

    // Suspicious submissions are kept but filed as spam, so a mistaken match can still be recovered.
    const links = (values.message?.match(/https?:\/\//g) ?? []).length;
    const spam = Boolean(raw.website) || (raw.elapsed !== undefined && raw.elapsed !== '' && Number(raw.elapsed) < 2500) || links > 2;
    const [row] = await q<{ id: string; ref: string }>(
      'insert into enquiries (form, name, phone, email, data, locale, status, notify_status) values ($1, $2, $3, $4, $5, $6, $7, $8) returning id, ref',
      [form, values.name, values.phone, values.email ?? '', values, locale, spam ? 'spam' : 'new', spam ? 'skipped' : 'pending'],
    );
    if (!spam) after(() => notify(row.id));

    const s = await getSettings();
    const lines = [ui(locale)('whatsappHello'), row.ref, ...describe(form, values).map(([k, v]) => `${k}: ${v}`)];
    return { ok: { ref: row.ref, whatsapp: waLink(s.whatsapp, lines.join('\n').slice(0, 1200)) } };
  } catch (e) {
    console.error('Enquiry could not be saved:', e);
    return { problem: 'e_failed', values: raw };
  }
}
