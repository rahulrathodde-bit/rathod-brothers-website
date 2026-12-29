import Link from 'next/link';
import { notFound } from 'next/navigation';
import { contentTypes } from '@/cms/schema';
import { requireUser } from '@/lib/auth';
import { q } from '@/lib/db';

export default async function List({ params }: { params: Promise<{ type: string }> }) {
  await requireUser();
  const { type } = await params;
  if (!Object.hasOwn(contentTypes, type)) notFound();
  const spec = contentTypes[type];
  const rows = await q<{ id: string; slug: string; status: string; image_id: string | null; name: string; hi: boolean; kn: boolean }>(
    `select id, slug, status, image_id, coalesce(nullif(data->'en'->>'name', ''), nullif(data->'en'->>'designation', ''), slug) as name,
       coalesce(nullif(data->'hi'->>'name', ''), nullif(data->'hi'->>'designation', '')) is not null as hi,
       coalesce(nullif(data->'kn'->>'name', ''), nullif(data->'kn'->>'designation', '')) is not null as kn
     from entries where type = $1 order by position, created_at`, [type]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-4xl">{spec.label}</h1>{!spec.fixed && <Link className="btn-navy" href={`/admin/content/${type}/new`}>Add {spec.one}</Link>}</div>
      <ul className="mt-7 bg-white">
        {rows.map((r) => (
          <li key={r.id} className="border-b border-line">
            <Link href={`/admin/content/${type}/${r.id}`} className="flex items-center gap-4 p-3 hover:bg-[#eaf0f7]">
              {spec.image && <span className="h-14 w-20 shrink-0 overflow-hidden bg-line">{r.image_id && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`/_next/image?url=${encodeURIComponent(`/media/${r.image_id}`)}&w=256&q=70`} alt="" loading="lazy" className="h-full w-full object-cover" />}</span>}
              <span className="min-w-0 flex-1 font-semibold text-navy">{r.name}</span>
              {(!r.hi || !r.kn) && <span className="text-right">Missing {[!r.hi && 'Hindi', !r.kn && 'Kannada'].filter(Boolean).join(' and ')}</span>}
              <span className={r.status === 'draft' ? 'font-semibold text-gold-dark' : ''}>{r.status === 'draft' ? 'Draft' : 'Published'}</span>
            </Link>
          </li>
        ))}
        {!rows.length && <li className="p-6">Nothing here yet. Use the button above to add the first {spec.one}.</li>}
      </ul>
    </>
  );
}
