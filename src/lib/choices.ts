import type { Locale } from '@/i18n/routes';
import type { Choices } from '@/components/EnquiryForm';
import { getEntries } from './content';
import type { FormName } from './forms';

/** Course and product lists for the forms. The English name goes into the message, so the office can always read it. */
export async function formChoices(form: FormName, locale: Locale): Promise<Choices> {
  const type = form === 'admission' ? 'course' : form === 'distribution' ? 'product' : null;
  if (!type) return {};
  const [here, english] = await Promise.all([getEntries(type, locale), getEntries(type, 'en')]);
  return { [type]: here.map((e, i) => ({ value: english[i].name, label: e.name })) };
}
