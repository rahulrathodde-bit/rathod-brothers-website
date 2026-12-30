import type { UiKey } from '@/i18n/ui';

export const formNames = ['general', 'travel', 'admission', 'partnership', 'distribution', 'visa', 'passport', 'event'] as const;
/** The forms with a page of their own, and the short one in the pop-up. */
export type FormName = (typeof formNames)[number] | 'quick';
export const isFormName = (v: unknown): v is FormName => (formNames as readonly unknown[]).includes(v);

export type FormField = {
  name: string;
  label: UiKey;
  type: 'text' | 'tel' | 'email' | 'date' | 'number' | 'select' | 'textarea';
  required?: boolean;
  /** Fixed choices, worded in ui.ts as o_<value>. */
  options?: string[];
  /** Choices taken from the content files. */
  from?: 'course' | 'product';
  autoComplete?: string;
  wide?: boolean;
  rows?: number;
};

const person = (label: UiKey = 'f_name'): FormField[] => [
  { name: 'name', label, type: 'text', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'f_phone', type: 'tel', required: true, autoComplete: 'tel' },
];
const email = (required = false): FormField => ({ name: 'email', label: 'f_email', type: 'email', required, autoComplete: 'email' });
const message = (label: UiKey = 'f_message', required = false): FormField => ({ name: 'message', label, type: 'textarea', required, wide: true });

export const travelCategories = ['air', 'holiday', 'hotel', 'corporate', 'visa', 'passport', 'bus', 'train', 'car', 'destination', 'insurance'];

export const forms: Record<FormName, FormField[]> = {
  quick: [...person(), { name: 'topic', label: 'f_topic', type: 'select', required: true, options: ['topicTravel', 'topicTraining', 'topicAmul', 'topicTrade', 'other'], wide: true }, { ...message('f_message'), rows: 2 }],
  general: [...person(), email(), { name: 'city', label: 'f_city', type: 'text', autoComplete: 'address-level2' }, message('f_message', true)],
  travel: [
    { name: 'category', label: 'f_category', type: 'select', required: true, options: travelCategories, wide: true },
    ...person(), email(true),
    { name: 'travellers', label: 'f_travellers', type: 'number', required: true },
    { name: 'from', label: 'f_from', type: 'text', required: true },
    { name: 'to', label: 'f_to', type: 'text', required: true },
    { name: 'depart', label: 'f_depart', type: 'date', required: true },
    { name: 'return', label: 'f_return', type: 'date' },
    message('f_requirements'),
  ],
  admission: [
    { name: 'name', label: 'f_student', type: 'text', required: true, autoComplete: 'name' },
    { name: 'parent', label: 'f_parent', type: 'text' },
    { name: 'phone', label: 'f_phone', type: 'tel', required: true, autoComplete: 'tel' },
    email(),
    { name: 'qualification', label: 'f_qualification', type: 'text', required: true },
    { name: 'course', label: 'f_course', type: 'select', required: true, from: 'course' },
    { name: 'batch', label: 'f_batch', type: 'select', options: ['morning', 'afternoon', 'evening', 'weekend'] },
    { name: 'city', label: 'f_city', type: 'text', required: true, autoComplete: 'address-level2' },
    message(),
  ],
  partnership: [
    { name: 'interest', label: 'f_interest', type: 'select', required: true, options: ['strategic', 'supplier', 'tea', 'trade', 'retail', 'other'], wide: true },
    ...person(), email(true),
    { name: 'company', label: 'f_company', type: 'text', autoComplete: 'organization' },
    { name: 'city', label: 'f_city', type: 'text', required: true, autoComplete: 'address-level2' },
    message('f_message', true),
  ],
  distribution: [
    { name: 'product', label: 'f_product', type: 'select', required: true, from: 'product', wide: true },
    ...person(), email(),
    { name: 'company', label: 'f_company', type: 'text', autoComplete: 'organization' },
    { name: 'quantity', label: 'f_quantity', type: 'text', required: true },
    { name: 'city', label: 'f_city', type: 'text', required: true, autoComplete: 'address-level2' },
    message(),
  ],
  visa: [
    ...person(), email(),
    { name: 'visaType', label: 'f_visaType', type: 'select', required: true, options: ['tourist', 'businessVisa', 'familyVisit', 'medical', 'student', 'transit', 'undecided'] },
    { name: 'country', label: 'f_country', type: 'text', required: true },
    { name: 'from', label: 'f_livesIn', type: 'text' },
    { name: 'depart', label: 'f_travelDate', type: 'date' },
    { name: 'applicants', label: 'f_applicants', type: 'number', required: true },
    message(),
  ],
  passport: [
    { name: 'service', label: 'f_service', type: 'select', required: true, options: ['fresh', 'renewal', 'tatkal', 'reissue', 'address', 'minor'], wide: true },
    ...person(), email(),
    { name: 'city', label: 'f_city', type: 'text', required: true, autoComplete: 'address-level2' },
    { name: 'preferred', label: 'f_preferred', type: 'date' },
    { name: 'slot', label: 'f_slot', type: 'select', options: ['slot1', 'slot2', 'slot3', 'anytime'] },
    message(),
  ],
  event: [
    ...person(), email(true),
    { name: 'company', label: 'f_companyName', type: 'text', required: true, autoComplete: 'organization' },
    { name: 'eventType', label: 'f_eventType', type: 'select', required: true, options: ['meetings', 'incentives', 'conferences', 'exhibitions', 'annual', 'gala', 'launch', 'offsite', 'awards', 'other'] },
    { name: 'place', label: 'f_to', type: 'text' },
    { name: 'eventDate', label: 'f_eventDate', type: 'date' },
    { name: 'guests', label: 'f_guests', type: 'number', required: true },
    message('f_aboutEvent'),
  ],
};

export const todayInIndia = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** Checks a submission. Returns the cleaned values and, per field, the ui key of the error. */
export function validate(form: FormName, raw: Record<string, string>, choices: Partial<Record<'course' | 'product', string[]>>, today = todayInIndia()) {
  const values: Record<string, string> = {};
  const errors: Record<string, UiKey> = {};
  for (const f of forms[form]) {
    const v = (raw[f.name] ?? '').replace(/\u0000/g, '').trim();
    values[f.name] = v;
    if (!v) {
      if (f.required) errors[f.name] = 'e_required';
      continue;
    }
    if (v.length > (f.type === 'textarea' ? 2000 : 160)) errors[f.name] = 'e_long';
    else if (f.type === 'tel' && !(/^\+?[\d\s()-]+$/.test(v) && /^\d{10,15}$/.test(v.replace(/\D/g, '')))) errors[f.name] = 'e_phone';
    else if (f.type === 'email' && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(v)) errors[f.name] = 'e_email';
    else if (f.type === 'number' && !(/^\d+$/.test(v) && +v >= 1 && +v <= (f.name === 'guests' ? 5000 : 500))) errors[f.name] = f.name === 'guests' ? 'e_guests' : 'e_number';
    else if (f.type === 'date' && !(/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && v >= today)) errors[f.name] = 'e_date';
    else if (f.type === 'select') {
      const allowed = f.from ? [...(choices[f.from] ?? []), 'unsure'] : f.options!;
      if (!allowed.includes(v)) errors[f.name] = 'e_required';
    }
  }
  if (values.depart && values.return && !errors.return && values.return < values.depart) errors.return = 'e_return';
  return { values, errors };
}
