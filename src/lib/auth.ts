import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { q } from './db';

export type User = { id: string; email: string; name: string; role: 'admin' | 'editor' };
const NAME = 'rb_session';
const HOURS = 12;
const hash = (t: string) => createHash('sha256').update(t).digest('hex');

export async function startSession(userId: string) {
  const token = randomBytes(32).toString('base64url');
  await q('delete from sessions where expires_at < now()');
  await q('insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + make_interval(hours => $3))', [hash(token), userId, HOURS]);
  (await cookies()).set(NAME, token, { httpOnly: true, sameSite: 'lax', secure: (process.env.SITE_URL ?? '').startsWith('https://') || Boolean(process.env.VERCEL), path: '/admin', maxAge: HOURS * 3600 });
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(NAME)?.value;
  if (token) await q('delete from sessions where token_hash = $1', [hash(token)]);
  jar.set(NAME, '', { path: '/admin', maxAge: 0 });
}
export const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(NAME)?.value;
  if (!token) return null;
  const [u] = await q<User>('select u.id, u.email, u.name, u.role from sessions s join users u on u.id = s.user_id where s.token_hash = $1 and s.expires_at > now()', [hash(token)]);
  return u ?? null;
});
/** Every dashboard page and action starts with this. */
export async function requireUser(role?: 'admin'): Promise<User> {
  const u = await currentUser();
  if (!u) redirect('/admin/login');
  if (role === 'admin' && u.role !== 'admin') redirect('/admin?denied=1');
  return u;
}
export const audit = (u: User, action: string, detail = '') => q('insert into audit_log (user_email, action, detail) values ($1, $2, $3)', [u.email, action, detail]);
