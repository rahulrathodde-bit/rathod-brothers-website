'use client';

import Link from 'next/link';
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from 'react';
import { submitEnquiry, type EnquiryState } from '@/app/actions';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { forms, todayInIndia, type FormField, type FormName } from '@/lib/forms';
import { WhatsAppIcon } from './icons';

export type Choices = Partial<Record<'course' | 'product', { value: string; label: string }[]>>;

/** `compact` is for narrow panels: closer rows and a full-width button. */
export function EnquiryForm(props: { locale: Locale; form: FormName; choices?: Choices; preset?: Record<string, string>; compact?: boolean; button?: UiKey }) {
  const [round, setRound] = useState(0);
  return <Inner key={round} {...props} again={() => setRound(round + 1)} />;
}

function Inner({ locale, form, choices = {}, preset = {}, compact, button = 'send', again }: { locale: Locale; form: FormName; choices?: Choices; preset?: Record<string, string>; compact?: boolean; button?: UiKey; again: () => void }) {
  const t = ui(locale);
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, {});
  const ref = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const opened = useRef(0);
  const [today, setToday] = useState('');
  const id = (n: string) => `${form}-${n}`;

  useEffect(() => {
    opened.current = Date.now();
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
    e.preventDefault(); // Keeps what was typed if the server finds a mistake. Without JavaScript the form still posts.
    const fd = new FormData(e.currentTarget);
    fd.set('elapsed', String(Date.now() - opened.current));
    startTransition(() => action(fd));
  }

  if (state.ok) {
    return (
      <div className="rounded-2xl bg-mist p-7 md:p-10" role="status">
        <h3 ref={done} tabIndex={-1} className="text-2xl outline-none">{t('sentTitle')}</h3>
        <p className="mt-4">{t('sentText')} <strong className="whitespace-nowrap text-navy">{state.ok.ref}</strong></p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a className="btn-gold" href={state.ok.whatsapp}><WhatsAppIcon />{t('continueWhatsapp')}</a>
          <button type="button" className="link" onClick={again}>{t('another')}</button>
        </div>
      </div>
    );
  }

  const err = (n: string) => state.errors?.[n];
  const control = (f: FormField) => {
    const p = {
      id: id(f.name), name: f.name, className: 'field mt-1.5', required: f.required,
      defaultValue: state.values?.[f.name] ?? preset[f.name] ?? '',
      'aria-invalid': err(f.name) ? true : undefined,
      'aria-describedby': err(f.name) ? id(f.name) + '-error' : undefined,
    };
    if (f.type === 'textarea') return <textarea {...p} rows={4} maxLength={2000} />;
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
    <form ref={ref} action={action} onSubmit={onSubmit} noValidate className={`relative grid sm:grid-cols-2 ${compact ? 'gap-x-4 gap-y-3' : 'gap-x-6 gap-y-5'}`}>
      <input type="hidden" name="form" value={form} />
      <input type="hidden" name="locale" value={locale} />
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {state.problem && <p role="alert" className="border-l-[5px] border-error bg-mist p-4 font-medium text-error sm:col-span-2">{t(state.problem)}</p>}
      {forms[form].map((f) => (
        <div key={f.name} className={f.wide ? 'sm:col-span-2' : ''}>
          <label htmlFor={id(f.name)} className="font-semibold text-navy">{t(f.label)}{!f.required && <span className="font-normal text-ink/80"> ({t('optional')})</span>}</label>
          {control(f)}
          {message(f.name)}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label className="flex gap-3">
          <input type="checkbox" name="consent" value="yes" id={id('consent')} required defaultChecked={state.values?.consent === 'yes'} aria-invalid={err('consent') ? true : undefined} aria-describedby={err('consent') ? id('consent') + '-error' : undefined} className="mt-1 h-6 w-6 shrink-0 accent-navy" />
          <span>{t('consent')} <Link className="link" href={localPath(locale, '/legal/privacy')}>{t('privacyPolicy')}</Link>.</span>
        </label>
        {message('consent')}
        <p className="mt-4 text-[0.95rem]">{t('noDocs')}</p>
      </div>
      <div className="sm:col-span-2"><button type="submit" disabled={pending} className={`btn-navy disabled:opacity-70 ${compact ? 'w-full' : 'min-w-48'}`}>{t(pending ? 'sending' : button)}</button></div>
    </form>
  );
}
