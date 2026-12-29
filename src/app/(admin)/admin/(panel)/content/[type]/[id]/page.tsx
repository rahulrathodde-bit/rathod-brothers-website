import Link from 'next/link';
import { notFound } from 'next/navigation';
import { contentTypes, type Field } from '@/cms/schema';
import { localeNames, locales } from '@/i18n/routes';
import { requireUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { deleteEntry, saveEntry } from '../../../../actions';
import { Form } from '../../../../Form';

type Row = { id: string; slug: string; status: string; position: number; image_id: string | null; data: Record<string, Record<string, string | string[]>> };

function Input({ f, scope, value }: { f: Field; scope: string; value?: string | string[] }) {
  const p = { name: `${scope}.${f.key}`, className: 'field mt-1 font-normal', defaultValue: Array.isArray(value) ? value.join('\n') : value ?? '' };
  const long = f.key === 'body' ? 9 : f.kind === 'list' ? 5 : 3;
  return (
    <label className="block font-semibold">{f.label}
      {f.kind === 'textarea' || f.kind === 'list' ? <textarea {...p} rows={long} /> : f.kind === 'select' ? <select {...p}>{f.options!.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select> : <input {...p} type={f.kind === 'date' ? 'date' : 'text'} />}
      {f.help && <span className="mt-1 block font-normal text-ink/80">{f.help}</span>}
    </label>
  );
}

export default async function Edit({ params, searchParams }: { params: Promise<{ type: string; id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireUser();
  const { type, id } = await params;
  if (!Object.hasOwn(contentTypes, type)) notFound();
  const spec = contentTypes[type];
  const isNew = id === 'new';
  if (isNew ? spec.fixed : !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [row] = isNew ? [] : await q<Row>('select id, slug, status, position, image_id, data from entries where id = $1 and type = $2', [id, type]);
  if (!isNew && !row) notFound();
  const [{ next }] = await q<{ next: number }>('select coalesce(max(position), -1) + 1 as next from entries where type = $1', [type]);
  const media = spec.image ? await q<{ id: string; alt: { en?: string }; filename: string }>('select id, alt, filename from media order by placeholder, created_at desc') : [];
  const { saved } = await searchParams;
  const path = row && spec.path?.(row.slug, row.data.shared as Record<string, string> | undefined);
  const own = spec.fields.filter((f) => !f.shared);
  const shared = spec.fields.filter((f) => f.shared);
  const thumb = (m: string, w = 256) => `/_next/image?url=${encodeURIComponent(`/media/${m}`)}&w=${w}&q=70`;
  return (
    <>
      <Link className="link" href={`/admin/content/${type}`}>All {spec.label.toLowerCase()}</Link>
      <h1 className="mt-4 text-4xl">{isNew ? `Add ${spec.one}` : String(row.data.en?.name || row.data.en?.designation || row.slug)}</h1>
      {saved && <p role="status" className="mt-5 border-l-4 border-[#1b7f4b] bg-white p-4">Saved{row?.status === 'published' ? ' and live on the website.' : ' as a draft.'} {path && row.status === 'published' && <a className="link" href={path} target="_blank">View the page</a>}</p>}
      <div className="mt-7"><Form key={row ? id + (saved ?? '') : 'new'} action={saveEntry} submit="Save">
        <input type="hidden" name="type" value={type} />
        <input type="hidden" name="id" value={row?.id ?? ''} />
        <div className="grid gap-5 2xl:grid-cols-3">
          {locales.map((l) => (
            <fieldset key={l} lang={l} className="min-w-0 space-y-5 bg-white p-6">
              <legend className="float-left mb-4 w-full font-bold text-2xl text-navy">{localeNames[l]}{l !== 'en' && <span lang="en" className="ml-3 font-sans text-base text-ink">shows English where empty</span>}</legend>
              <div className="clear-both space-y-5">{own.map((f) => <Input key={f.key} f={f} scope={l} value={row?.data[l]?.[f.key]} />)}</div>
            </fieldset>
          ))}
        </div>
        <div className="grid gap-5 bg-white p-6 md:grid-cols-2">
          <label className="block font-semibold">Visibility<select name="status" defaultValue={row?.status ?? 'draft'} className="field mt-1 font-normal"><option value="draft">Draft, not on the website</option><option value="published">Published</option></select></label>
          <label className="block font-semibold">Order<input name="position" type="number" min={0} defaultValue={row?.position ?? next} className="field mt-1 font-normal" /><span className="mt-1 block font-normal text-ink/80">Lower numbers come first</span></label>
          {isNew && <label className="block font-semibold">Web name<input name="slug" className="field mt-1 font-normal" /><span className="mt-1 block font-normal text-ink/80">Part of the page address, for example group-tours. Leave empty to use the English name.</span></label>}
          {shared.map((f) => <Input key={f.key} f={f} scope="shared" value={row?.data.shared?.[f.key]} />)}
        </div>
        {spec.image && (
          <fieldset className="min-w-0 bg-white p-6">
            <legend className="float-left mb-4 w-full font-bold text-2xl text-navy">Photo</legend>
            <div className="clear-both">
              <label className="block font-semibold">Upload a new photo<input type="file" name="upload" accept="image/jpeg,image/png,image/webp" className="field mt-1 font-normal" /></label>
              <p className="mb-3 mt-5 font-semibold">Or choose from the library</p>
              <div className="grid max-h-80 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-5 xl:grid-cols-8">
                <label className="grid aspect-[4/3] cursor-pointer place-items-center border-4 border-line has-checked:border-gold"><input type="radio" name="image" value="" defaultChecked={!row?.image_id} className="sr-only" />No photo</label>
                {media.map((m) => <label key={m.id} className="aspect-[4/3] cursor-pointer overflow-hidden border-4 border-transparent has-checked:border-gold has-focus-visible:border-navy" title={m.alt.en || m.filename}><input type="radio" name="image" value={m.id} defaultChecked={row?.image_id === m.id} className="sr-only" />{/* eslint-disable-next-line @next/next/no-img-element */}<img src={thumb(m.id)} alt={m.alt.en || m.filename} loading="lazy" className="h-full w-full object-cover" /></label>)}
              </div>
            </div>
          </fieldset>
        )}
      </Form></div>
      {row && !spec.fixed && <details className="mt-10 bg-white p-6"><summary className="cursor-pointer font-semibold">Delete this {spec.one}</summary><form action={deleteEntry} className="mt-4"><input type="hidden" name="type" value={type} /><input type="hidden" name="id" value={row.id} /><p className="mb-3">It will disappear from the website and cannot be restored. To hide it for now, set it to Draft instead.</p><button className="btn bg-error text-white">Delete permanently</button></form></details>}
    </>
  );
}
