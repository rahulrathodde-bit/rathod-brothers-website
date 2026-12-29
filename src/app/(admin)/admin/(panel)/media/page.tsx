import { requireUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { updateMedia, uploadMedia } from '../../actions';
import { Form } from '../../Form';

type M = { id: string; filename: string; width: number; height: number; alt: Record<string, string>; credit: string; placeholder: boolean; used: number };
const langs = [['en', 'Description in English'], ['hi', 'Description in Hindi'], ['kn', 'Description in Kannada']] as const;

export default async function Media({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requireUser();
  const { saved } = await searchParams;
  const media = await q<M>('select id, filename, width, height, alt, credit, placeholder, (select count(*)::int from entries where image_id = m.id) as used from media m order by placeholder, created_at desc');
  return (
    <>
      <h1 className="text-4xl">Photo library</h1>
      {saved && <p role="status" className="mt-5 border-l-4 border-[#1b7f4b] bg-white p-4">Saved.</p>}
      <section className="mt-7 bg-white p-6">
        <h2 className="mb-5 text-2xl">Add a photo</h2>
        <Form action={uploadMedia} submit="Upload" className="grid gap-5 md:grid-cols-2">
          <label className="block font-semibold">Photo (JPG, PNG or WebP, up to 10 MB)<input type="file" name="file" accept="image/jpeg,image/png,image/webp" className="field mt-1 font-normal" /></label>
          <label className="block font-semibold">Photographer or owner<input name="credit" className="field mt-1 font-normal" /></label>
          {langs.map(([k, l]) => <label key={k} className="block font-semibold">{l}<input name={k} className="field mt-1 font-normal" /></label>)}
        </Form>
      </section>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {media.map((m) => (
          <li key={m.id} className="bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/_next/image?url=${encodeURIComponent(`/media/${m.id}`)}&w=640&q=70`} alt={m.alt.en || m.filename} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-4">
              <p className="font-semibold text-navy">{m.alt.en || m.filename}</p>
              <p>{m.width} × {m.height}. Used in {m.used} {m.used === 1 ? 'place' : 'places'}.{m.placeholder && ' Stock photo.'}</p>
              <details className="mt-2"><summary className="cursor-pointer font-semibold underline decoration-gold underline-offset-4">Edit or delete</summary>
                <form action={updateMedia} className="mt-3 space-y-3">
                  <input type="hidden" name="id" value={m.id} />
                  {langs.map(([k, l]) => <label key={k} className="block">{l}<input name={k} defaultValue={m.alt[k] ?? ''} className="field mt-1" /></label>)}
                  <label className="block">Photographer or owner<input name="credit" defaultValue={m.credit} className="field mt-1" /></label>
                  <div className="flex flex-wrap gap-3"><button name="do" value="save" className="btn-navy">Save</button><button name="do" value="delete" className="btn bg-error text-white">Delete photo</button></div>
                  {m.used > 0 && <p>Deleting removes it from the {m.used} {m.used === 1 ? 'place' : 'places'} that use it.</p>}
                </form>
              </details>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
