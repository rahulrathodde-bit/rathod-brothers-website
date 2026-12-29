'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import sharp from 'sharp';
import { contentTypes, settingFields } from '@/cms/schema';
import { locales } from '@/i18n/routes';
import { audit, endSession, requireUser, startSession } from '@/lib/auth';
import { q } from '@/lib/db';
import { notify } from '@/lib/enquiries';
import { hashPassword, verifyPassword } from '@/lib/password';
import { clearLimit, visitorKey, withinLimit } from '@/lib/rate';

export type Result = { error?: string; done?: string };
const str = (fd: FormData, k: string) => (typeof fd.get(k) === 'string' ? (fd.get(k) as string).trim() : '');
const publish = () => revalidatePath('/', 'layout');
const isId = (v: string) => /^[0-9a-f-]{36}$/.test(v);

export async function login(_: Result, fd: FormData): Promise<Result> {
  const email = str(fd, 'email').toLowerCase();
  const byVisitor = `login:${await visitorKey()}`;
  const byEmail = `login-email:${email.slice(0, 200)}`;
  const allowed = (await withinLimit(byVisitor, 10, 15)) && (await withinLimit(byEmail, 10, 15));
  if (!allowed) return { error: 'Too many attempts. Please wait 15 minutes and try again.' };
  const [u] = await q<{ id: string; password_hash: string }>('select id, password_hash from users where email = $1', [email]);
  // The hash is computed either way, so response time does not reveal which emails exist.
  const ok = verifyPassword(str(fd, 'password'), u?.password_hash ?? hashPassword('no such user'));
  if (!u || !ok) return { error: 'That email and password do not match.' };
  await clearLimit(byVisitor);
  await clearLimit(byEmail);
  await startSession(u.id);
  redirect('/admin');
}
export async function logout() {
  await endSession();
  redirect('/admin/login');
}

export async function updateEnquiry(fd: FormData) {
  const u = await requireUser();
  const id = str(fd, 'id');
  const status = str(fd, 'status');
  if (!isId(id) || !['new', 'in_progress', 'closed', 'spam'].includes(status)) return;
  const [r] = await q<{ ref: string }>('update enquiries set status = $2, notes = $3, updated_at = now() where id = $1 returning ref', [id, status, str(fd, 'notes').slice(0, 5000)]);
  if (r) await audit(u, 'Updated enquiry', `${r.ref}: ${status.replace('_', ' ')}`);
  redirect(`/admin/enquiries/${id}?saved=1`);
}
export async function resendEmail(fd: FormData) {
  await requireUser();
  const id = str(fd, 'id');
  if (isId(id)) await notify(id);
  redirect(`/admin/enquiries/${id}`);
}
export async function deleteEnquiry(fd: FormData) {
  const u = await requireUser('admin');
  const [r] = isId(str(fd, 'id')) ? await q<{ ref: string }>('delete from enquiries where id = $1 returning ref', [str(fd, 'id')]) : [];
  if (r) await audit(u, 'Deleted enquiry', r.ref);
  redirect('/admin/enquiries');
}

async function storeImage(file: File, alt: Record<string, string>, credit: string): Promise<string> {
  if (file.size > 10 * 1024 * 1024) throw new Error('The photo is larger than 10 MB.');
  let out;
  try {
    // Re-encoding drops location data and anything hidden in the file.
    out = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 }).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  } catch {
    throw new Error('This file could not be read as a photo. Use JPG, PNG or WebP.');
  }
  const [m] = await q<{ id: string }>("insert into media (filename, mime, bytes, width, height, alt, credit) values ($1, 'image/webp', $2, $3, $4, $5, $6) returning id", [file.name.slice(0, 200), out.data, out.info.width, out.info.height, alt, credit]);
  return m.id;
}

export async function saveEntry(_: Result, fd: FormData): Promise<Result> {
  const u = await requireUser();
  const type = str(fd, 'type');
  const id = str(fd, 'id');
  const spec = Object.hasOwn(contentTypes, type) ? contentTypes[type] : undefined;
  if (!spec || (id && !isId(id))) return { error: 'This content could not be found.' };
  if (!id && spec.fixed) return { error: 'New items cannot be added here.' };

  const data: Record<string, Record<string, string | string[]>> = { en: {}, hi: {}, kn: {}, shared: {} };
  for (const f of spec.fields) {
    for (const scope of f.shared ? ['shared'] : locales) {
      const v = str(fd, `${scope}.${f.key}`).replace(/\r/g, '').slice(0, 20_000);
      data[scope][f.key] = f.kind === 'list' ? v.split('\n').map((x) => x.trim()).filter(Boolean) : v;
    }
  }
  const status = str(fd, 'status') === 'published' ? 'published' : 'draft';
  const title = String(data.en.name || data.en.designation || '');
  if (!title) return { error: 'Add the English name or heading first.' };
  if (type === 'video' && !/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(String(data.shared.url))) return { error: 'Paste the full YouTube link, starting with https://' };

  let image: string | null = isId(str(fd, 'image')) ? str(fd, 'image') : null;
  const file = fd.get('upload');
  if (file instanceof File && file.size) {
    try {
      image = await storeImage(file, { en: title, hi: String(data.hi.name || ''), kn: String(data.kn.name || '') }, '');
    } catch (e) {
      return { error: (e as Error).message };
    }
  }
  if (type === 'gallery' && !image) return { error: 'Choose or upload a photo.' };
  const position = Math.max(0, Math.min(9999, Math.round(Number(str(fd, 'position')) || 0)));

  let target = id;
  if (id) {
    const [before] = await q<{ data: Record<string, unknown> }>('select data from entries where id = $1 and type = $2', [id, type]);
    if (!before) return { error: 'This item no longer exists.' };
    await q('update entries set data = $2, status = $3, image_id = $4, position = $5, updated_at = now() where id = $1', [id, data, status, image, position]);
  } else {
    const slug = (str(fd, 'slug') || title).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
    if (!slug) return { error: 'Add a web name using English letters.' };
    const [row] = await q<{ id: string }>('insert into entries (type, slug, position, status, image_id, data) values ($1, $2, $3, $4, $5, $6) on conflict do nothing returning id', [type, slug, position, status, image, data]);
    if (!row) return { error: `Another ${spec.one} already uses the web name “${slug}”. Choose a different one.` };
    target = row.id;
  }
  await audit(u, id ? `Edited ${spec.one}` : `Added ${spec.one}`, `${title} (${status})`);
  publish();
  redirect(`/admin/content/${type}/${target}?saved=1`);
}
export async function deleteEntry(fd: FormData) {
  const u = await requireUser();
  const type = str(fd, 'type');
  const spec = Object.hasOwn(contentTypes, type) ? contentTypes[type] : undefined;
  if (!spec || spec.fixed || !isId(str(fd, 'id'))) return;
  const [r] = await q<{ slug: string }>('delete from entries where id = $1 and type = $2 returning slug', [str(fd, 'id'), type]);
  if (r) await audit(u, `Deleted ${spec.one}`, r.slug);
  publish();
  redirect(`/admin/content/${type}`);
}

export async function uploadMedia(_: Result, fd: FormData): Promise<Result> {
  const u = await requireUser();
  const file = fd.get('file');
  if (!(file instanceof File) || !file.size) return { error: 'Choose a photo first.' };
  if (!str(fd, 'en')) return { error: 'Describe the photo in English. Screen readers and search engines use this.' };
  try {
    await storeImage(file, { en: str(fd, 'en'), hi: str(fd, 'hi'), kn: str(fd, 'kn') }, str(fd, 'credit'));
  } catch (e) {
    return { error: (e as Error).message };
  }
  await audit(u, 'Uploaded photo', file.name);
  revalidatePath('/admin/media');
  return { done: 'Photo added. You can now choose it on any page.' };
}
export async function updateMedia(fd: FormData) {
  const u = await requireUser();
  const id = str(fd, 'id');
  if (!isId(id)) return;
  if (str(fd, 'do') === 'delete') {
    const [r] = await q<{ filename: string }>('delete from media where id = $1 returning filename', [id]);
    if (r) await audit(u, 'Deleted photo', r.filename);
  } else {
    await q('update media set alt = $2, credit = $3 where id = $1', [id, { en: str(fd, 'en'), hi: str(fd, 'hi'), kn: str(fd, 'kn') }, str(fd, 'credit')]);
    await audit(u, 'Edited photo details', str(fd, 'en'));
  }
  publish();
  redirect('/admin/media?saved=1');
}

export async function saveSettings(_: Result, fd: FormData): Promise<Result> {
  const u = await requireUser('admin');
  const mail = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/;
  for (const f of settingFields) {
    const v = str(fd, f.key);
    if ((f.key === 'email' || f.key.startsWith('mail_')) && !v.split(',').every((m) => mail.test(m.trim()))) return { error: `Check the address in “${f.label}”.` };
    if ((f.key === 'phone' || f.key === 'whatsapp') && !/^\d{11,15}$/.test(v.replace(/\D/g, ''))) return { error: `“${f.label}” needs the country code, for example +91 98673 39454.` };
    if (['facebook', 'instagram', 'linkedin', 'youtube'].includes(f.key) && v && !v.startsWith('https://')) return { error: `“${f.label}” must start with https://` };
    if (f.key === 'ga_id' && v && !/^G-[A-Z0-9]+$/.test(v)) return { error: 'The Analytics ID looks like G-ABC123.' };
  }
  for (const f of settingFields) await q('insert into settings (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value, updated_at = now()', [f.key, str(fd, f.key)]);
  await audit(u, 'Changed settings');
  publish();
  return { done: 'Settings saved.' };
}

export async function addUser(_: Result, fd: FormData): Promise<Result> {
  const u = await requireUser('admin');
  const email = str(fd, 'email').toLowerCase();
  const password = str(fd, 'password');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !str(fd, 'name')) return { error: 'Add a name and a valid email address.' };
  if (password.length < 12) return { error: 'Use a password of at least 12 characters.' };
  const rows = await q('insert into users (email, name, role, password_hash) values ($1, $2, $3, $4) on conflict do nothing returning id', [email, str(fd, 'name'), str(fd, 'role') === 'admin' ? 'admin' : 'editor', hashPassword(password)]);
  if (!rows.length) return { error: 'Someone with that email already has an account.' };
  await audit(u, 'Added user', email);
  revalidatePath('/admin/users');
  return { done: `${email} can now sign in. Give them the password privately and ask them to change it.` };
}
export async function removeUser(fd: FormData) {
  const u = await requireUser('admin');
  const id = str(fd, 'id');
  if (isId(id) && id !== u.id) {
    const [r] = await q<{ email: string }>('delete from users where id = $1 returning email', [id]);
    if (r) await audit(u, 'Removed user', r.email);
  }
  redirect('/admin/users');
}
export async function changePassword(_: Result, fd: FormData): Promise<Result> {
  const u = await requireUser();
  const [row] = await q<{ password_hash: string }>('select password_hash from users where id = $1', [u.id]);
  if (!(await withinLimit(`password:${u.id}`, 10, 15))) return { error: 'Too many attempts. Please wait 15 minutes.' };
  if (!verifyPassword(str(fd, 'current'), row.password_hash)) return { error: 'Your current password is not correct.' };
  if (str(fd, 'next').length < 12) return { error: 'Use at least 12 characters.' };
  if (str(fd, 'next') !== str(fd, 'again')) return { error: 'The two new passwords are different.' };
  await q('update users set password_hash = $2 where id = $1', [u.id, hashPassword(str(fd, 'next'))]);
  await q('delete from sessions where user_id = $1', [u.id]);
  await startSession(u.id);
  await audit(u, 'Changed own password');
  return { done: 'Password changed. Other devices have been signed out.' };
}
