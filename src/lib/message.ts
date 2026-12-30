import { settings } from '@/content/settings';
import { ui, isUiKey } from '@/i18n/ui';
import { forms, type FormName } from './forms';

const titles: Record<FormName, string> = { quick: 'Quick enquiry', general: 'General enquiry', travel: 'Travel enquiry', admission: 'Admission enquiry', partnership: 'Partnership enquiry', distribution: 'Product enquiry', visa: 'Visa enquiry', passport: 'Passport enquiry', event: 'Event enquiry' };

/** What the visitor typed as one message, with English labels so the office can always read it. */
export function enquiryMessage(form: FormName, values: Record<string, string>) {
  const t = ui('en');
  const lines = forms[form].filter((f) => values[f.name]).map((f) => {
    const v = values[f.name];
    const key = `o_${v}`;
    return `${t(f.label)}: ${f.from && v === 'unsure' ? t('notSure') : f.options && isUiKey(key) ? t(key) : v}`;
  });
  const text = [`${titles[form]} from the website`, '', ...lines].join('\n');
  return {
    whatsapp: `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`,
    email: `mailto:${settings.email}?subject=${encodeURIComponent(`${titles[form]}: ${values.name}`)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`,
  };
}
