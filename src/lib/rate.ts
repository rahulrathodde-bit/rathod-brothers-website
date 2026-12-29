import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { q } from './db';

const secret = () => {
  const s = process.env.APP_SECRET || process.env.DATABASE_URL; // both are private to the server
  if (!s) throw new Error('APP_SECRET is not set');
  return s;
};

export async function visitorKey() {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0].trim() || h.get('x-real-ip') || 'unknown';
  return createHmac('sha256', secret()).update(ip).digest('hex').slice(0, 32);
}

/** Counts this attempt and says whether the bucket is still within its limit. */
export async function withinLimit(bucket: string, max: number, minutes: number) {
  await q("delete from rate_events where at < now() - interval '1 day'");
  await q('insert into rate_events (bucket) values ($1)', [bucket]);
  const [r] = await q<{ n: number }>('select count(*)::int as n from rate_events where bucket = $1 and at > now() - make_interval(mins => $2)', [bucket, minutes]);
  return r.n <= max;
}
export const clearLimit = (bucket: string) => q('delete from rate_events where bucket = $1', [bucket]);
