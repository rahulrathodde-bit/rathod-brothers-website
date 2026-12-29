import { q } from '@/lib/db';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response('Not found', { status: 404 });
  const [m] = await q<{ bytes: Buffer; mime: string }>('select bytes, mime from media where id = $1', [id]);
  if (!m) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(m.bytes), {
    headers: { 'Content-Type': m.mime, 'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Length': String(m.bytes.length) },
  });
}
