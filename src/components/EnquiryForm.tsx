'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { forms, todayInIndia, validate, type FormField, type FormName } from '@/lib/forms';
import { enquiryMessage } from '@/lib/message';
import { WhatsAppIcon } from './icons';

export type Choices = Partial<Record<'course' | 'product', { value: string; label: string }[]>>;

type State = { ok?: { whatsapp: string; email: string }; errors?: Record<string, UiKey> };

/** Checks what was typed and opens WhatsApp with it as a message. Nothing is stored. `compact` is for narrow panels: closer rows and a full-width button. */
export function EnquiryForm(props: { locale: Locale; form: FormName; choices?: Choices; preset?: Record<string, string>; compact?: boolean; button?: UiKey }) {
  const [round, setRound] = useState(0);
  return <Inner key={round} {...props} again={() => setRound(round + 1)} />;
}

function Inner({ locale, form, choices = {}, preset = {}, compact, button = 'send', again }: { locale: Locale; form: FormName; choices?: Choices; preset?: Record<string, string>; compact?: boolean; button?: UiKey; again: () => void }) {
  const t = ui(locale);
  const [state, setState] = useState<State>({});
  const ref = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const [today, setToday] = useState('');
  const id = (n: string) => `${form}-${n}`;

  useEffect(() => {
    setToday(todayInIndia());
    // Links such as /enquiry/travel?to=Dubai&category=holiday, and the panel on the home page, fill in what is already known.
    new URLSearchParams(location.search).forEach((value, name) => {
      const el = ref.current?.elements.namedItem(name);
      if (forms[form].some((f) => f.name === name && !['name', 'phone', 'email'].includes(name)) && (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) && !el.value) el.value = value.slice(0, name === 'message' ? 600 : 160);
    });
  }, []);
  useEffect(() => {
    if (state.ok) done.current?.focus();
    else if (state.errors) ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)]));
    const names = (type: 'course' | 'product') => choices[type]?.map((c) => c.value) ?? [];
    const { values, errors } = validate(form, raw, { course: names('course'), product: names('product') });
    if (raw.consent !== 'yes') errors.consent = 'e_consent';
    if (Object.keys(errors).length) return setState({ errors });
    const ok = enquiryMessage(form, values);
    setState({ ok });
    const tab = window.open(ok.whatsapp, '_blank');
    if (tab) tab.opener = null;
    else location.href = ok.whatsapp; // The browser blocked a new tab
  }

  if (state.ok) {
    return (
      <div className="rounded-2xl bg-mist p-7 md:p-10" role="status">
        <h3 ref={done} tabIndex={-1} className="text-2xl outline-none">{t('sentTitle')}</h3>
        <p className="mt-4">{t('sentText')}</p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a className="btn-gold" href={state.ok.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon />{t('continueWhatsapp')}</a>
          <a className="link" href={state.ok.email}>{t('sendEmail')}</a>
          <button type="button" className="link" onClick={again}>{t('another')}</button>
        </div>
      </div>
    );
  }

  const err = (n: string) => state.errors?.[n];
  const control = (f: FormField) => {
    const p = {
      id: id(f.name), name: f.name, className: 'field mt-1.5', required: f.required,
      defaultValue: preset[f.name] ?? '',
      'aria-invalid': err(f.name) ? true : undefined,
      'aria-describedby': err(f.name) ? id(f.name) + '-error' : undefined,
    };
    if (f.type === 'textarea') return <textarea {...p} rows={f.rows ?? 4} maxLength={2000} />;
    if (f.type === 'select') {
      return (
        <select {...p}>
          <option value="">{t('choose')}</option>
          {f.from ? choices[f.from]?.map((c) => <option key={c.value} value={c.value}>{c.label}</option>) : f.options!.map((o) => <option key={o} value={o}>{t(`o_${o}` as UiKey)}</option>)}
          {f.from && <option value="unsure">{t('notSure')}</option>}
        </select>
      );
    }
    return <input {...p} type={f.type} autoComplete={f.autoComplete} inputMode={f.type === 'number' ? 'numeric' : undefined} min={f.type === 'number' ? 1 : f.type === 'date' ? today || undefined : undefined} max={f.type === 'number' ? (f.name === 'guests' ? 5000 : 500) : undefined} maxLength={f.type === 'date' || f.type === 'number' ? undefined : 160} />;
  };
  const message = (n: string) => err(n) && <p id={id(n) + '-error'} className="mt-1.5 text-[0.95rem] font-medium text-error">{t(err(n)!)}</p>;

  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className={`relative grid sm:grid-cols-2 ${compact ? 'gap-x-4 gap-y-3' : 'gap-x-6 gap-y-5'}`}>
      {state.errors && <p role="alert" className="border-l-[5px] border-error bg-mist p-4 font-medium text-error sm:col-span-2">{t('e_summary')}</p>}
      {forms[form].map((f) => (
        <div key={f.name} className={f.wide ? 'sm:col-span-2' : ''}>
          <label htmlFor={id(f.name)} className="font-semibold text-navy">{t(f.label)}{!f.required && <span className="font-normal text-ink/80"> ({t('optional')})</span>}</label>
          {control(f)}
          {message(f.name)}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label className="flex gap-3">
          <input type="checkbox" name="consent" value="yes" id={id('consent')} required aria-invalid={err('consent') ? true : undefined} aria-describedby={err('consent') ? id('consent') + '-error' : undefined} className="mt-1 h-6 w-6 shrink-0 accent-navy" />
          <span>{t('consent')} <Link className="link" href={localPath(locale, '/legal/privacy')}>{t('privacyPolicy')}</Link>.</span>
        </label>
        {message('consent')}
        <p className="mt-4 text-[0.95rem]">{t('noDocs')}</p>
      </div>
      <div className="sm:col-span-2"><button type="submit" className={`btn-navy ${compact ? 'w-full' : 'min-w-48'}`}>{t(button)}</button></div>
    </form>
  );
}
