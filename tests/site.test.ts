// Checks a running copy of the site in a real browser, against a TEST database.
// Start the site with SMTP_HOST=127.0.0.1 SMTP_PORT=2525 and an admin user, then:
//   ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run test:site [-- crawl layout forms admin ui]
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { createRequire } from 'node:module';
import pg from 'pg';
import { chromium, type BrowserContext, type Page } from 'playwright-core';
import { localPath, locales, parsePath } from '../src/i18n/routes.ts';

try { process.loadEnvFile('.env'); } catch { /* settings may already be in the environment */ }
const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
if (!/^http:\/\/(localhost|127\.0\.0\.1)/.test(BASE) || !/@(localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL ?? '')) throw new Error('These tests write to the database, so they only run against localhost.');
const only = process.argv.slice(2);
const run = (name: string) => !only.length || only.includes(name);
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
let passed = 0;
const failures: string[] = [];
const check = (ok: unknown, what: string) => { if (ok) passed++; else { failures.push(what); console.log('FAIL', what); } };
const until = async (f: () => unknown, ms = 6000) => { const end = Date.now() + ms; while (Date.now() < end) { if (await f()) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
async function pool<T>(items: T[], n: number, f: (t: T) => Promise<void>) {
  const left = [...items];
  await Promise.all(Array.from({ length: n }, async () => { for (let x = left.shift(); x !== undefined; x = left.shift()) await f(x); }));
}

// A small mail server that accepts everything and remembers it.
const mails: string[] = [];
const smtp = createServer((s) => {
  let body = '', reading = false;
  s.on('error', () => {});
  s.write('220 test\r\n');
  s.on('data', (d) => {
    const text = d.toString();
    if (reading) {
      body += text;
      if (body.endsWith('\r\n.\r\n')) { mails.push(body); body = ''; reading = false; s.write('250 ok\r\n'); }
      return;
    }
    for (const line of text.split('\r\n').filter(Boolean)) {
      if (/^DATA/i.test(line)) { reading = true; s.write('354 go\r\n'); } else if (/^QUIT/i.test(line)) s.end('221 bye\r\n'); else s.write('250 ok\r\n');
    }
  });
});
if (run('forms') || run('admin')) await new Promise<void>((r) => smtp.listen(2525, '127.0.0.1', r));

const executablePath = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
let visitor = 10;
const context = (width = 1280, extra = {}): Promise<BrowserContext> => browser.newContext({ viewport: { width, height: 850 }, reducedMotion: 'reduce', extraHTTPHeaders: { 'x-forwarded-for': `10.9.${Math.floor(Math.random() * 250)}.${visitor++}` }, ...extra });
const watch = (p: Page, where: string) => {
  p.on('pageerror', (e) => check(false, `${where}: script error ${e}`));
  p.on('console', (m) => { if (m.type() === 'error') check(false, `${where}: console ${m.text().slice(0, 200)}`); });
};
const sitemap = [...(await (await fetch(`${BASE}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

async function crawl() {
  const seen = new Set<string>(), from = new Map<string, string>(), ids = new Map<string, Set<string>>(), hashes: [string, string, string][] = [], titles = new Map<string, string>();
  const queue = [...new Set(sitemap)];
  const add = (p: string, src: string) => { if (!seen.has(p) && !queue.includes(p)) { queue.push(p); from.set(p, src); } };
  const visit = async (p: string) => {
    if (seen.has(p)) return;
    seen.add(p);
    const res = await fetch(BASE + p, { redirect: 'manual' });
    if (res.status !== 200) return check(false, `link ${p} answers ${res.status} (linked from ${from.get(p)})`);
    passed++;
    if (!res.headers.get('content-type')?.includes('html')) return void (await res.arrayBuffer());
    const html = await res.text();
    ids.set(p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    const { locale, path } = parsePath(p.split('?')[0]);
    if (!p.includes('?') && !path.startsWith('/search')) {
      check(html.includes(`<html lang="${locale === 'en' ? 'en-IN' : locale}"`), `${p}: page language`);
      check(html.match(/rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/$/, '') === (BASE + p).replace(/\/$/, ''), `${p}: canonical address`);
      for (const l of locales) check(html.includes(`hrefLang="${l}" href="${BASE}${localPath(l, path)}"`) || (path === '/' && l === 'en'), `${p}: link to ${l} version`);
      const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? '', d = html.match(/name="description" content="(.*?)"/)?.[1] ?? '';
      check(title.length > 8 && !titles.has(title), `${p}: title "${title}" is unique (also ${titles.get(title)})`);
      titles.set(title, p);
      check(d.length > 30, `${p}: description`);
      if (locale !== 'en') check(/[\u0900-\u097f\u0c80-\u0cff]/.test(title) && /[\u0900-\u097f\u0c80-\u0cff]/.test(d), `${p}: translated title and description`);
      check((html.match(/<h1/g) ?? []).length === 1, `${p}: one main heading`);
      for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(m[1]); passed++; } catch { check(false, `${p}: structured data`); }
    }
    for (const m of html.matchAll(/<a\b[^>]*?href="([^"]*)"[^>]*>/g)) {
      const href = m[1].replace(/&amp;/g, '&');
      if (!href || href === '#') check(false, `${p}: empty link`);
      else if (href.startsWith('#')) hashes.push([p, p, href.slice(1)]);
      else if (href.startsWith('/')) { const [q, h] = href.split('#'); add(q, p); if (h) hashes.push([p, q, h]); }
      else check(/^(https:\/\/|tel:\+91|mailto:[^@]+@)/.test(href), `${p}: odd link ${href}`);
      if (locale !== 'en' && href.startsWith('/') && !/hreflang/i.test(m[0])) check(parsePath(href).locale === locale, `${p}: link ${href} leaves the language`);
    }
    for (const m of html.matchAll(/<img\b[^>]*>/g)) check(/\salt="/.test(m[0]), `${p}: image without alt`);
  };
  while (queue.length) await pool(queue.splice(0), 8, visit);
  for (const [src, page, h] of hashes) check(ids.get(page)?.has(h), `${src}: link to ${page}#${h}`);
  for (const p of ['/nope', '/hi/nope', '/travel/nope', '/kn/shikshana/nope', '/legal/nope', '/businesses/holidays/nope', '/businesses/holidays/honeymoons', '/enquiry/nope', '/media/nope']) check((await fetch(BASE + p)).status === 404, `${p} is a 404`);
  for (const [a, b] of [['/en/about', '/about'], ['/hi/contact', '/hi/sampark']]) { const r = await fetch(BASE + a, { redirect: 'manual' }); check(r.status === 308 && r.headers.get('location')?.endsWith(b), `${a} redirects`); }
  const drafts = (await db.query("select slug, data->'en'->>'name' as name from entries where type = 'course' and status = 'draft'")).rows;
  const edu = await (await fetch(`${BASE}/education`)).text();
  for (const d of drafts) check((await fetch(`${BASE}/education/${d.slug}`)).status === 404 && !edu.includes(d.slug), `draft ${d.slug} is hidden`);
  console.log(`crawl: ${seen.size} addresses, ${hashes.length} in-page links`);
}

const key = process.env.PAGES?.split(',') ?? ['/', '/about', '/businesses', '/businesses/holidays/kashmir', '/travel', '/travel/visa-documentation-assistance', '/education', '/education/diploma-airlines-travel-management', '/enterprises', '/enterprises/amul-distribution-retail', '/leadership', '/gallery', '/news', '/contact', '/enquiry/travel', '/enquiry/admission', '/enquiry/visa', '/enquiry/passport', '/enquiry/event', '/search?q=visa', '/legal/privacy', '/nope'];
async function layout() {
  const jobs = locales.flatMap((l) => key.map((p) => localPath(l, p)));
  await pool(jobs, 4, async (path) => {
    const ctx = await context();
    const p = await ctx.newPage();
    if (!path.endsWith('nope')) watch(p, path);
    await p.goto(BASE + path);
    for (const width of [320, 390, 768, 1024, 1200, 1440, 1920]) {
      await p.setViewportSize({ width, height: 850 });
      const wide = await p.evaluate(() => {
        const w = document.documentElement.clientWidth;
        return document.documentElement.scrollWidth <= w ? '' : [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > w + 1).slice(0, 3).map((e) => `${e.tagName}.${String(e.className).slice(0, 40)}`).join(' ');
      });
      check(!wide, `${path} at ${width}px scrolls sideways: ${wide}`);
      if (width === 390 || width === 1440) {
        await p.addScriptTag({ content: axe });
        const found = await p.evaluate(async () => ((await (window as any).axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations as any[]).map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n: any) => n.target + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`));
        check(!found.length, `${path} at ${width}px accessibility: ${found.join('; ')}`);
      }
    }
    await ctx.close();
  });
}

const day = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const inputs: Record<string, Record<string, string>> = {
  general: { name: 'Test Person', phone: '+91 98765 43210', city: 'Mumbai', message: 'A general question' },
  travel: { category: 'holiday', name: 'Test Person', phone: '9876543210', email: 'test@example.com', travellers: '3', from: 'Mumbai', to: 'Singapore', depart: day(20), return: day(27), message: 'Window seats' },
  admission: { name: 'Test Student', parent: 'Test Parent', phone: '9876543210', qualification: 'PUC', course: '#1', batch: 'morning', city: 'Vijayapura' },
  partnership: { interest: 'supplier', name: 'Test Person', phone: '9876543210', email: 'test@example.com', company: 'Test Co', city: 'Pune', message: 'Supply of tea' },
  distribution: { product: '#1', name: 'Test Person', phone: '9876543210', company: 'Test Shop', quantity: '20 boxes', city: 'Vijayapura' },
  visa: { name: 'Test Person', phone: '9876543210', visaType: 'tourist', country: 'Japan', applicants: '2', depart: day(40) },
  passport: { name: 'Test Person', phone: '9876543210', service: '#1', city: 'Pune' },
  event: { name: 'Test Person', phone: '9876543210', email: 'test@example.com', company: 'Test Co', eventType: 'offsite', guests: '120' },
};
async function fill(p: Page, form: string, over: Record<string, string> = {}) {
  for (const [k, v] of Object.entries({ ...inputs[form], ...over })) {
    const f = p.locator(`#${form}-${k}`);
    if (await f.evaluate((e) => e.tagName === 'SELECT')) await f.selectOption(v === '#1' ? { index: 1 } : v); else await f.fill(v);
  }
  await p.locator(`#${form}-consent`).check();
}
const refOf = async (p: Page) => { await p.locator('[role=status] strong').waitFor({ timeout: 8000 }); return (await p.locator('[role=status] strong').innerText()).trim(); };

async function formTests() {
  const jobs = Object.keys(inputs).flatMap((f) => locales.map((l) => [f, l] as const));
  await pool(jobs, 4, async ([form, l]) => {
    const where = `${form} form in ${l}`;
    const ctx = await context(l === 'hi' ? 390 : 1280);
    const p = await ctx.newPage();
    watch(p, where);
    try {
      await p.goto(BASE + localPath(l, `/enquiry/${form}`), { waitUntil: 'networkidle' });
      const send = p.locator('main form button[type=submit]');
      await send.click();
      await p.locator('main form [role=alert]').waitFor();
      check(await p.locator('main form [aria-invalid=true]').count() >= 4, `${where}: empty form shows errors`);
      check(await p.evaluate(() => document.activeElement?.getAttribute('aria-invalid') === 'true'), `${where}: focus moves to the first mistake`);
      await fill(p, form, { phone: '123' });
      await send.click();
      await until(async () => (await p.locator('main form [aria-invalid=true]').count()) === 1);
      check(await p.locator(`#${form}-phone[aria-invalid=true]`).count() === 1, `${where}: only the phone is flagged`);
      check(await p.locator(`#${form}-name`).inputValue() === inputs[form].name, `${where}: typed values stay after a mistake`);
      await p.locator(`#${form}-phone`).fill(inputs[form].phone);
      await p.waitForTimeout(2600); // Faster than this is treated as a robot
      await send.click();
      const ref = await refOf(p);
      const wa = decodeURIComponent((await p.locator('[role=status] a.btn-gold').getAttribute('href')) ?? '');
      check(wa.startsWith('https://wa.me/919867339454?text=') && wa.includes(ref) && wa.includes(inputs[form].name), `${where}: WhatsApp follow-up`);
      const { rows: [e] } = await db.query('select * from enquiries where ref = $1', [ref]);
      check(e?.form === form && e.locale === l && e.status === 'new' && e.data.name === inputs[form].name, `${where}: saved in the database`);
      check(await until(() => mails.some((m) => m.includes(`enquiry ${ref} from`) && /To: Kumar@rathodbrothers\.com/i.test(m))), `${where}: notification email`);
      check(await until(async () => (await db.query('select notify_status from enquiries where ref = $1', [ref])).rows[0].notify_status === 'sent'), `${where}: email marked sent`);
      await p.locator('[role=status] button').click();
      check(await p.locator(`#${form}-name`).inputValue() === '', `${where}: another enquiry starts empty`);
    } catch (err) { check(false, `${where}: ${String(err).slice(0, 300)}`); }
    await ctx.close();
  });

  const post = async (over: Record<string, string>, header: string) => {
    const ctx = await context(1280, { extraHTTPHeaders: { 'x-forwarded-for': header } });
    const p = await ctx.newPage();
    await p.goto(`${BASE}/enquiry/general`, { waitUntil: 'networkidle' });
    return { ctx, p, over };
  };
  { // Hidden field filled by a robot
    const { ctx, p } = await post({}, '10.1.1.1');
    await fill(p, 'general');
    await p.locator('input[name=website]').evaluate((e: HTMLInputElement) => { e.value = 'http://spam.example'; });
    await p.waitForTimeout(2600);
    await p.locator('main form button[type=submit]').click();
    const ref = await refOf(p);
    const { rows: [e] } = await db.query('select status, notify_status from enquiries where ref = $1', [ref]);
    check(e.status === 'spam' && e.notify_status === 'skipped', 'robot submission is filed as spam without an email');
    await ctx.close();
  }
  { // Seven quick submissions from one visitor
    const { ctx, p } = await post({}, '10.1.1.2');
    for (let i = 0; i < 6; i++) { await fill(p, 'general'); await p.locator('main form button[type=submit]').click(); await refOf(p); await p.locator('[role=status] button').click(); }
    await fill(p, 'general');
    await p.locator('main form button[type=submit]').click();
    await p.locator('main form [role=alert]').waitFor();
    check(await p.locator('[role=status] strong').count() === 0, 'the seventh enquiry in an hour is refused');
    check(await p.locator('#general-message').inputValue() !== '', 'refused enquiry keeps its text');
    await ctx.close();
  }
  { // No JavaScript
    const ctx = await context(1280, { javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto(`${BASE}/enquiry/general`);
    await fill(p, 'general');
    await p.locator('main form button[type=submit]').click();
    check(/^RB-\d+$/.test(await refOf(p).catch(() => '')), 'form works without JavaScript');
    await ctx.close();
  }
  { // Choices carried from a service or course page
    const ctx = await context();
    const p = await ctx.newPage();
    await p.goto(`${BASE}/travel/car-rentals`);
    check(await p.locator('#travel-category').inputValue() === 'car', 'service page preselects its category');
    await p.goto(`${BASE}/education/diploma-airlines-travel-management`);
    check((await p.locator('#admission-course').inputValue()).length > 5, 'course page preselects its course');
    await ctx.close();
  }
}

async function admin() {
  const ctx = await context();
  const p = await ctx.newPage();
  watch(p, 'dashboard');
  const site = async (path: string) => (await fetch(BASE + path)).text();
  for (const path of ['/admin', '/admin/enquiries', '/admin/export', '/admin/users', '/admin/content/course']) check((await fetch(BASE + path, { redirect: 'manual' })).headers.get('location')?.includes('/admin/login'), `${path} needs sign-in`);
  const signIn = async (q: Page, email: string, password: string) => { await q.goto(`${BASE}/admin/login`, { waitUntil: 'networkidle' }); await q.locator('[name=email]').fill(email); await q.locator('[name=password]').fill(password); await q.getByRole('button', { name: 'Sign in' }).click(); };
  const email = process.env.ADMIN_EMAIL!, password = process.env.ADMIN_PASSWORD!;
  await signIn(p, email, 'wrong password');
  await p.getByText('do not match').waitFor();
  await signIn(p, email, password);
  await p.getByRole('heading', { name: 'Overview' }).waitFor();
  const cookie = (await ctx.cookies()).find((c) => c.name === 'rb_session');
  check(cookie?.httpOnly && cookie.sameSite === 'Lax', 'session cookie is protected');
  for (const path of ['', '/enquiries', ...['page', 'block', 'service', 'course', 'facility', 'venture', 'product', 'leader', 'news', 'gallery', 'video', 'office', 'legal'].map((t) => `/content/${t}`), '/media', '/settings', '/users', '/account', '/activity']) {
    const r = await p.goto(`${BASE}/admin${path}`);
    check(r?.status() === 200 && await p.locator('main h1').count() === 1, `dashboard screen ${path || '/'}`);
    await p.setViewportSize({ width: 390, height: 850 });
    check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `dashboard ${path} fits a phone`);
    await p.setViewportSize({ width: 1280, height: 850 });
    await p.addScriptTag({ content: axe });
    const found = await p.evaluate(async () => ((await (window as any).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] })).violations as any[]).map((v) => `${v.id} ${v.nodes[0].target}`));
    check(!found.length, `dashboard ${path} accessibility: ${found.join('; ')}`);
  }
  const save = async () => { await p.getByRole('button', { name: 'Save', exact: true }).click(); await p.getByRole('status').first().waitFor(); };

  // Edit a course, see it live in two languages, put it back
  const { rows: [course] } = await db.query("select * from entries where type = 'course' and status = 'published' order by position limit 1");
  await site(`/education/${course.slug}`);
  await p.goto(`${BASE}/admin/content/course/${course.id}`, { waitUntil: 'networkidle' });
  await p.locator('[name="en.duration"]').fill('Test duration 123');
  await p.locator('[name="hi.duration"]').fill('परीक्षण अवधि 123');
  await save();
  check((await site(`/education/${course.slug}`)).includes('Test duration 123'), 'an edited course is live at once');
  check((await site(localPath('hi', `/education/${course.slug}`))).includes('परीक्षण अवधि 123'), 'the Hindi edit is live');
  check((await site(localPath('kn', `/education/${course.slug}`))).includes('Test duration 123'), 'an empty Kannada field shows English');
  await db.query('update entries set data = $2 where id = $1', [course.id, course.data]);

  // A new item: draft, then published, then deleted
  await p.goto(`${BASE}/admin/content/news/new`, { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: 'Save', exact: true }).click();
  await p.getByText('Add the English name').waitFor();
  await p.locator('[name="en.name"]').fill('Test announcement <b>x</b>');
  await p.locator('[name="en.summary"]').fill('Only for testing this website.');
  await p.locator('[name="en.body"]').fill('## Part one\n\nHello <script>window.bad=1</script>\n\n- a\n- b');
  await p.locator('[name="shared.date"]').fill(day(0));
  await p.locator('[name=upload]').setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: readFileSync('public/og.png') });
  await save();
  const id = p.url().match(/news\/([0-9a-f-]{36})/)?.[1];
  const { rows: [item] } = await db.query('select slug, status, image_id from entries where id = $1', [id]);
  check(item?.status === 'draft' && item.image_id, 'a new item starts as a draft with its uploaded photo');
  check((await fetch(`${BASE}/news/${item.slug}`)).status === 404, 'the draft is not on the website');
  await p.goto(`${BASE}/admin/content/news/${id}`, { waitUntil: 'networkidle' });
  await p.locator('[name=status]').selectOption('published');
  await save();
  const live = await fetch(`${BASE}/news/${item.slug}`), html = await live.text();
  check(live.status === 200 && html.includes('<h2') && !html.includes('<script>window.bad') && html.includes(`/media/${item.image_id}`.replace(/\//g, '%2F')), 'the published item is live, with its photo and with code shown as text');
  check((await site('/news')).includes(item.slug) && (await site('/sitemap.xml')).includes(item.slug), 'it is in the news list and the sitemap');
  await p.goto(`${BASE}/admin/content/news/${id}`, { waitUntil: 'networkidle' });
  await p.getByText('Delete this announcement').click();
  await p.getByRole('button', { name: 'Delete permanently' }).click();
  await p.waitForURL('**/admin/content/news');
  check((await fetch(`${BASE}/news/${item.slug}`)).status === 404, 'a deleted item leaves the website');

  // Photo library
  await p.goto(`${BASE}/admin/media`, { waitUntil: 'networkidle' });
  await p.locator('[name=file]').setInputFiles({ name: 'bad.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('not a photo') });
  await p.locator('section [name=en]').fill('Library test photo');
  await p.getByRole('button', { name: 'Upload' }).click();
  await p.getByText('could not be read as a photo').waitFor();
  await p.locator('[name=file]').setInputFiles({ name: 'good.png', mimeType: 'image/png', buffer: readFileSync('public/og.png') });
  await p.getByRole('button', { name: 'Upload' }).click();
  await p.getByText('Photo added').waitFor();
  const card = p.locator('li', { hasText: 'Library test photo' }).first();
  await card.locator('summary').click();
  await card.getByRole('button', { name: 'Delete photo' }).click();
  await p.waitForURL('**saved=1');
  check((await db.query("select 1 from media where alt->>'en' = 'Library test photo'")).rowCount === 0, 'photos upload and delete');
  await db.query('delete from media where id = $1', [item.image_id]);

  // Settings
  await p.goto(`${BASE}/admin/settings`, { waitUntil: 'networkidle' });
  await p.locator('[name=ga_id]').fill('nonsense');
  await p.getByRole('button', { name: 'Save settings' }).click();
  await p.getByText('looks like G-').waitFor();
  await p.locator('[name=ga_id]').fill('G-TEST12345');
  await p.locator('[name=gsc_token]').fill('token-for-test');
  await p.locator('[name=instagram]').fill('https://www.instagram.com/example');
  await p.getByRole('button', { name: 'Save settings' }).click();
  await p.getByText('Settings saved').waitFor();
  const home = await site('/');
  check(home.includes('google-site-verification" content="token-for-test"') && home.includes('instagram.com/example'), 'settings reach the website');
  {
    const c = await context(390), v = await c.newPage(), asked: string[] = [];
    await c.route(/googletagmanager/, (r) => { asked.push(r.request().url()); return r.fulfill({ contentType: 'text/javascript', body: '' }); });
    await v.goto(BASE, { waitUntil: 'networkidle' });
    const bar = v.getByRole('region', { name: /cookie|analytics/i });
    check(await bar.count() === 1 && !asked.length, 'analytics waits for consent');
    await bar.getByRole('button').nth(0).click();
    await v.reload({ waitUntil: 'networkidle' });
    check(await bar.count() === 0 && !asked.length, 'a refusal is remembered');
    await v.locator('footer button').click();
    await bar.getByRole('button').nth(1).click();
    check(await until(() => asked.length), 'analytics loads after consent');
    await c.close();
  }
  await p.goto(`${BASE}/admin/settings`, { waitUntil: 'networkidle' });
  for (const k of ['ga_id', 'gsc_token', 'instagram']) await p.locator(`[name=${k}]`).fill('');
  await p.getByRole('button', { name: 'Save settings' }).click();
  await p.getByText('Settings saved').waitFor();

  // Enquiry handling
  const { rows: [q1] } = await db.query("insert into enquiries (form, name, phone, email, data) values ('general', '=Test Formula', '9876543210', 'x@example.com', $1) returning id, ref", [{ name: '=Test Formula', phone: '9876543210', message: '<img src=x onerror=alert(1)>' }]);
  await p.goto(`${BASE}/admin/enquiries?q=${q1.ref}`);
  await p.getByRole('link', { name: q1.ref }).click();
  await p.getByRole('heading', { name: '=Test Formula' }).waitFor();
  check((await p.getByRole('link', { name: 'WhatsApp' }).getAttribute('href'))?.startsWith('https://wa.me/919876543210'), 'the reply link has the country code');
  await p.getByRole('button', { name: 'Send the email now' }).click();
  check(await until(() => mails.some((m) => m.includes(q1.ref))), 'the email can be sent again');
  await p.goto(`${BASE}/admin/enquiries/${q1.id}`);
  await p.locator('[name=status]').selectOption('in_progress');
  await p.locator('[name=notes]').fill('Called back');
  await save();
  const { rows: [q2] } = await db.query('select status, notes from enquiries where id = $1', [q1.id]);
  check(q2.status === 'in_progress' && q2.notes === 'Called back', 'status and notes are saved');
  const csv = await (await ctx.request.get(`${BASE}/admin/export`)).text();
  check(csv.includes(q1.ref) && csv.includes(`"'=Test Formula"`), 'the Excel download is complete and safe');

  // Users and roles
  await p.goto(`${BASE}/admin/users`, { waitUntil: 'networkidle' });
  await p.locator('[name=name]').fill('Test Editor');
  await p.locator('[name=email]').fill('editor@example.com');
  await p.locator('[name=password]').fill('editor password 1');
  await p.getByRole('button', { name: 'Add user' }).click();
  await p.getByText('can now sign in').waitFor();
  const ctx2 = await context(), e = await ctx2.newPage();
  await signIn(e, 'editor@example.com', 'editor password 1');
  await e.getByRole('heading', { name: 'Overview' }).waitFor();
  for (const path of ['settings', 'users', 'activity']) { await e.goto(`${BASE}/admin/${path}`); check(e.url().includes('denied'), `editors cannot open ${path}`); }
  await e.goto(`${BASE}/admin/enquiries/${q1.id}`);
  check(await e.getByText('Delete this enquiry').count() === 0, 'editors cannot delete enquiries');
  await e.goto(`${BASE}/admin/account`, { waitUntil: 'networkidle' });
  await e.locator('[name=current]').fill('editor password 1');
  await e.locator('[name=next]').fill('editor password 2');
  await e.locator('[name=again]').fill('editor password 2');
  await e.getByRole('button', { name: 'Change password' }).click();
  await e.getByText('Password changed').waitFor();
  await p.goto(`${BASE}/admin/enquiries/${q1.id}`);
  await p.getByText('Delete this enquiry').click();
  await p.getByRole('button', { name: 'Delete permanently' }).click();
  await p.waitForURL('**/admin/enquiries');
  check((await db.query('select 1 from enquiries where id = $1', [q1.id])).rowCount === 0, 'administrators can delete an enquiry');
  await p.goto(`${BASE}/admin/users`);
  await p.locator('summary', { hasText: 'Remove' }).click();
  await p.getByRole('button', { name: 'Remove Test Editor' }).click();
  await until(async () => (await db.query("select 1 from users where email = 'editor@example.com'")).rowCount === 0);
  await e.goto(`${BASE}/admin`);
  check(e.url().includes('/admin/login'), 'a removed user is signed out');
  await ctx2.close();
  await p.goto(`${BASE}/admin/activity`);
  check(await p.getByText('Changed settings').count() > 0, 'changes are in the activity log');
  await p.getByRole('button', { name: /Sign out/ }).last().click();
  await p.waitForURL('**/admin/login');
  await ctx.close();
  const c3 = await context(), g = await c3.newPage();
  for (let i = 0; i < 11; i++) { await signIn(g, 'nobody@example.com', `guess ${i} xx`); await g.locator('form [role=alert]').waitFor(); }
  check(await g.getByText('Too many attempts').count() === 1, 'password guessing is slowed down');
  await c3.close();
}

async function interface_() {
  const ctx = await context(1366);
  const p = await ctx.newPage();
  watch(p, 'interface');
  await p.goto(BASE, { waitUntil: 'networkidle' });
  const nav = p.locator('header nav');
  check(await nav.locator(':scope > ul > li').count() === 10, 'ten menu items');
  await nav.getByRole('link', { name: 'Travel', exact: false }).first().hover();
  check(await until(async () => await nav.locator('ul ul a').count() >= 13), 'the travel menu opens on hover');
  await p.mouse.move(5, 800);
  const toggle = nav.locator('button[aria-expanded]').first();
  await toggle.focus();
  await p.keyboard.press('Enter');
  check(await toggle.getAttribute('aria-expanded') === 'true', 'menus open from the keyboard');
  await p.keyboard.press('Escape');
  check(await toggle.getAttribute('aria-expanded') === 'false', 'Escape closes the menu');
  await p.goto(`${BASE}/travel/car-rentals`);
  await p.locator('header [data-languages] summary').first().click();
  await p.locator('header').getByRole('link', { name: 'हिन्दी' }).first().click();
  await p.waitForURL('**/hi/yatra-prabandhan/car-rentals');
  await p.locator('header [data-languages] summary').first().click();
  await p.locator('header').getByRole('link', { name: 'ಕನ್ನಡ' }).first().click();
  await p.waitForURL('**/kn/pravasa-nirvahane/car-rentals');
  passed += 2;
  for (const l of locales) {
    await p.goto(BASE + localPath(l, '/search'));
    await p.locator('#q').fill('visa');
    await p.locator('main form button').click();
    await p.waitForURL('**q=visa');
    check((await p.locator('main ul li a').first().getAttribute('href'))?.includes('visa'), `search for visa in ${l}`);
  }
  await p.goto(`${BASE}/search?q=zzzz`);
  check(await p.locator('main').getByRole('link').last().getAttribute('href') === '/contact', 'an empty search offers contact');
  await p.goto(`${BASE}/gallery`, { waitUntil: 'networkidle' });
  const all = await p.locator('main li button.zoom').count();
  await p.locator('main button[aria-pressed]').nth(1).click();
  const some = await p.locator('main li button.zoom').count();
  check(some > 0 && some < all, 'gallery filter');
  await p.locator('main li button.zoom').first().click();
  const caption = () => p.locator('dialog[open] p').first().innerText();
  const one = await caption();
  await p.keyboard.press('ArrowRight');
  check(await until(async () => (await caption()) !== one), 'gallery arrows');
  await p.keyboard.press('Escape');
  check(await p.locator('dialog[open]').count() === 0, 'gallery closes');
  await p.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
  check(await p.locator('iframe').count() === 0, 'maps load only when asked');
  await ctx.route(/google\.com\/maps|maps\.google/, (r) => r.fulfill({ contentType: 'text/html', body: 'map' }));
  await p.locator('main button', { hasText: /map/i }).first().click();
  check(await p.locator('iframe[src*="google.com"]').count() === 1, 'the map opens');
  await ctx.close();

  const m = await context(390, { hasTouch: true, isMobile: true });
  const q = await m.newPage();
  watch(q, 'phone');
  await q.goto(BASE, { waitUntil: 'networkidle' });
  await q.getByRole('button', { name: 'Menu' }).tap();
  await q.locator('dialog[open] ul summary').nth(1).tap();
  await q.locator('dialog[open] ul details[open] a').nth(1).tap();
  await q.waitForURL('**/travel/*');
  check(await until(async () => await q.locator('dialog[open]').count() === 0), 'the phone menu opens, navigates and closes');
  check(await q.locator('a[href^="https://wa.me/919867339454"].fixed').isVisible(), 'floating WhatsApp button');
  await m.close();
}

const started = Date.now();
const guard = (name: string, f: () => Promise<void>) => run(name) ? f().catch((e) => check(false, `${name} stopped: ${String(e.stack).slice(0, 700)}`)) : undefined;
// The dashboard changes content, so it runs after the parts that only read or submit.

async function homeHero() {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await p.goto(BASE + '/', { waitUntil: 'load' });
  const trip = p.locator('[data-trip]');
  await trip.locator('#trip-from').fill('Pune');
  await trip.locator('#trip-to').fill('Dubai');
  await trip.getByRole('button', { name: 'Swap the two cities' }).click();
  check(await trip.locator('#trip-from').inputValue() === 'Dubai', 'the two cities swap');
  await trip.getByRole('button', { name: 'Swap the two cities' }).click();
  await trip.getByText('Hotels').click();
  check(await trip.locator('#trip-from').count() === 0, 'hotels do not ask for a departure city');
  await trip.getByText('Holidays').click();
  await trip.locator('#trip-from').fill('Pune');
  await trip.locator('#trip-depart').fill('2027-03-10');
  await trip.locator('#trip-travellers').fill('3');
  await trip.getByRole('button', { name: 'Enquire' }).click();
  await p.waitForURL('**/enquiry/travel?**');
  const filled = async () => Promise.all(['category', 'from', 'to', 'depart', 'travellers'].map((n) => p.locator(`#travel-${n}`).inputValue()));
  check(await until(async () => (await filled()).join() === 'holiday,Pune,Dubai,2027-03-10,3'), 'the enquiry form starts with the trip from the home page');

  await p.goto(BASE + '/businesses');
  check(await p.locator('main section[id^=division-]').count() === 4, 'four divisions on their page');
  check(await p.locator('main ul a[href^="#division-"]').count() === 4, 'a card for each of the four divisions');
  const pane = (id: string) => p.locator(`[data-desk-pane=${id}]`);
  // Chrome does not report prefetches that it answers from its cache, so waiting for a quiet network can wait for ever
  const open = async (hash = '') => { await p.goto('about:blank'); await p.goto(BASE + '/businesses' + hash); await p.waitForTimeout(800); };
  const tabs = ['india', 'world', 'honeymoon', 'visas', 'passports', 'events', 'flights', 'hotels'];
  for (const tab of tabs) {
    await p.locator(`[data-desk-tab=${tab}]`).click();
    check(await p.locator('[data-desk-pane]:visible').count() === 1 && await pane(tab).isVisible(), `the ${tab} tab opens`);
  }
  const form = () => until(async () => p.url().includes('/enquiry/travel?') && Boolean(await p.locator('#travel-category').inputValue()));
  const values = async (...names: string[]) => (await Promise.all(names.map((n) => p.locator(`#travel-${n}`).inputValue()))).join('|');

  // India: kinds, every place, then a search that opens one place
  await p.locator('[data-desk-tab=india]').click();
  let cards = pane('india').locator('[data-item]:visible');
  check(await cards.count() === 8, 'India starts with eight places');
  await pane('india').locator('[data-show-all]').click();
  check(await cards.count() === Number(await pane('india').locator('strong[data-count]').innerText()), 'all places are shown on request');
  await pane('india').locator('label:has([data-filter])', { hasText: 'Beach' }).click();
  check((await cards.evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.kinds))).every((k) => k!.includes('beach')) && await cards.count() > 0, 'places filter by kind');
  await pane('india').locator('[name=place]').selectOption('kashmir');
  await pane('india').locator('[name=length]').selectOption('short');
  await pane('india').getByRole('button', { name: 'Search packages' }).click();
  await p.waitForURL('**/businesses/holidays/kashmir');
  cards = p.locator('[data-item]:visible');
  check(await until(async () => (await cards.evaluateAll((l) => l.map((e) => Number((e as HTMLElement).dataset.n)))).every((n) => n <= 3)) && await cards.count() > 0, 'the search is carried to the place');
  await p.locator('[data-clear]:visible').first().click();
  const total = await cards.count();
  check(total === Number(await p.locator('strong[data-count]').innerText()) && total >= 5, 'clearing shows every package');
  await p.locator('[data-sort]').selectOption('long');
  const nights = await cards.evaluateAll((l) => l.map((e) => Number((e as HTMLElement).dataset.n)));
  check(nights.every((n, i) => !i || n <= nights[i - 1]), 'packages sort by length');
  check(!(await p.locator('[data-max]').count()) && !/₹/.test(await p.locator('main').innerText()), 'no price is shown until one is entered');
  for (let i = 0; i < 3; i++) await cards.nth(i).locator('[data-compare]').check();
  check(await cards.nth(3).locator('[data-compare]').isDisabled(), 'three packages can be compared, not four');
  await p.locator('[data-compare-bar] [data-open]').click();
  check(await p.locator('dialog[open] [data-compare-table] dl:visible').count() === 3, 'the comparison opens');
  await p.keyboard.press('Escape');
  await p.locator('[data-compare-clear]').click();
  await cards.first().getByRole('button', { name: 'Details' }).click();
  check(await p.locator('dialog[open] ol li').count() >= 4, 'package details show the plan for each day');
  await p.locator('dialog[open]').getByRole('link', { name: 'Enquire now' }).click();
  check(await form() && (await values('category', 'to')) === 'holiday|Kashmir', 'a package is carried into the enquiry');

  // Honeymoon: pages, saved packages, own search and request
  await open('#desk-honeymoon');
  const honey = pane('honeymoon');
  cards = honey.locator('[data-item]:visible');
  check(await honey.isVisible() && await cards.count() === 6, 'a link can open the honeymoon tab');
  const first = await cards.first().getAttribute('data-slug');
  await honey.locator('[data-pager] button').nth(1).click();
  check(await cards.first().getAttribute('data-slug') !== first, 'the second page shows other packages');
  await cards.first().locator('[data-save]').click();
  await p.reload();
  await p.waitForTimeout(800);
  await honey.locator('label', { hasText: 'Saved' }).click();
  check(await cards.count() === 1, 'saved packages are remembered');
  await honey.locator('[data-clear]').first().click();
  await honey.locator('[data-view=list]').click();
  check(await honey.locator('[data-items]').evaluate((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length) === 1, 'packages can be shown as a list');
  await honey.locator('[name=region]').selectOption('world');
  await honey.getByRole('button', { name: 'Search', exact: true }).click();
  check((await cards.evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.region))).every((r) => r === 'world'), 'the honeymoon search filters the list');
  await honey.locator('form [name=to]').fill('Bali');
  await honey.locator('label', { hasText: 'Couple photos' }).click();
  await honey.locator('form').getByRole('button', { name: 'Get a quote' }).click();
  check(await form() && /^holiday\|Bali\|2\|.*Honeymoon.*Couple photos/.test(await values('category', 'to', 'travellers', 'message')), 'the honeymoon request is carried into the enquiry');

  // Every shortcut to a form chooses something that the form offers
  await open();
  for (const tab of ['visas', 'passports', 'events']) {
    await p.locator(`[data-desk-tab=${tab}]`).click();
    for (const b of await pane(tab).locator('[data-fill][data-value]:not([data-value=""])').all()) {
      await b.click();
      const target = (await b.getAttribute('data-fill'))!, value = await b.getAttribute('data-value');
      check(await p.locator(target).inputValue() === value, `${tab}: ${value} is chosen in the form`);
    }
  }
  await p.locator('[data-desk-tab=visas]').click();
  await pane('visas').locator('[data-word]').fill('jap');
  check(await pane('visas').locator('[data-item]:visible').count() === 1, 'the country search works');

  await p.locator('[data-desk-tab=flights]').click();
  const fly = pane('flights');
  check(!(await fly.locator('[name=return]').isVisible()), 'one way does not ask for a return date');
  await fly.locator('label', { hasText: 'Round trip' }).click();
  await fly.locator('[data-route]').first().click();
  await fly.locator('[data-swap]').click();
  await fly.locator('[name=depart]').fill('2027-03-10');
  await fly.locator('[name=return]').fill('2027-03-17');
  await fly.getByRole('button', { name: 'More: Adults' }).click();
  await fly.locator('label', { hasText: 'Non-stop' }).click();
  await fly.getByRole('button', { name: 'Ask for fares' }).click();
  check(await form() && /^air\|Dubai\|Mumbai\|2027-03-10\|2027-03-17\|2\|.*Round trip.*Economy.*Non-stop/.test(await values('category', 'from', 'to', 'depart', 'return', 'travellers', 'message')), 'the flight request is carried into the enquiry');

  await open('#desk-hotels');
  const hotels = pane('hotels');
  await hotels.locator('[data-filter=region][value=india]').check();
  check((await hotels.locator('[data-item]:visible').evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.region))).every((r) => r === 'india'), 'hotel ideas filter by place');
  await hotels.locator('[data-fill="#hotel-to"]').first().click();
  await hotels.locator('label', { hasText: '4 star' }).click();
  await hotels.locator('form').getByRole('button', { name: 'Check availability' }).click();
  check(await form() && /^hotel\|Dubai\|.*4 star/.test(await values('category', 'to', 'message')), 'the hotel request is carried into the enquiry');

  await open();
  await p.locator('[data-open=trip-planner]:visible').first().click();
  const planner = p.locator('#trip-planner');
  await planner.locator('[data-value=Maldives]').click();
  await planner.locator('[data-to-step="2"]:visible').click();
  await planner.locator('[name=nights]').fill('6');
  await planner.locator('[data-to-step="3"]:visible').click();
  await planner.locator('[name=money]').fill('90000');
  await planner.getByRole('button', { name: 'Get a quote' }).click();
  check(await form() && /^holiday\|Maldives\|2\|.*6.*90000/.test(await values('category', 'to', 'travellers', 'message')), 'the trip planner is carried into the enquiry');
  await p.goto(BASE + '/');
  check(await p.locator('main [data-division]').count() === 4, 'four divisions on the home page');
  const text = await p.locator('main').innerText();
  check(!/₹|\bINR\b|\bRs\.? ?\d/.test(text), 'no amounts on the home page');
  check(await p.locator('[data-top] a').count() === 4 && await p.locator('[data-plans] > li').count() === 8, 'top destinations and plan cards');
  const rail = p.locator('[data-cities]');
  await rail.locator('[data-tabs] button:visible').nth(1).click();
  check(await rail.getByText('Varanasi').isVisible() && await rail.getByText('Mysuru', { exact: true }).isVisible() && !(await rail.getByText('Krabi', { exact: true }).isVisible()), 'the India tab shows places in India');
  const strip = rail.locator('[data-rail]:visible ul');
  await rail.locator('[data-rail]:visible').getByRole('button', { name: 'More' }).click();
  check(await until(async () => await strip.evaluate((e) => e.scrollLeft) > 100), 'the arrow moves the cities');
  for (const [name, box] of [['attractions', '[data-slider]:has([data-dots])'], ['Bali plans', '[data-panel=bali]']] as const) {
    const row = p.locator(box).first();
    await row.locator('[data-move="1"]:visible').click();
    check(await until(async () => await row.locator('[data-track]').evaluate((e) => e.scrollLeft) > 100), `the arrow moves the ${name}`);
  }
  const dots = p.locator('[data-dots] button');
  await dots.first().click();
  check(await until(async () => await dots.first().getAttribute('aria-current') === 'true'), 'a dot goes to its part of the row');
  await p.locator('[data-save-place=dubai]').click();
  await p.locator('[data-save-place=singapore]').click();
  await p.reload();
  check(await until(() => p.locator('[data-saved-bar]').isVisible()) && await p.locator('[data-save-place=dubai]').getAttribute('aria-pressed') === 'true', 'saved places are remembered');
  await p.locator('[data-saved-bar] a').click();
  await p.waitForURL('**/enquiry/travel?**');
  check(await until(async () => await p.locator('#travel-to').inputValue() === 'Singapore, Dubai'), 'saved places are carried into the enquiry');
  await p.goto(BASE + '/');
  await p.locator('[data-case="3"]').click();
  check(await p.locator('[data-chat="3"]').isVisible() && !(await p.locator('[data-chat="1"]').isVisible()), 'the chat follows the chosen example');
  await p.locator('[data-visa] a[href*="/enquiry/visa"]').first().click();
  await p.waitForURL('**/enquiry/visa?**');
  check(await until(async () => await p.locator('#visa-country').inputValue() === 'United Arab Emirates'), 'the country is carried into the visa enquiry');
  await p.goto(BASE + '/');
  await p.locator('[data-plans] a[href*="#package-"]').first().click();
  check(await until(() => p.locator('dialog[open]#package-vienna-classic').isVisible()), 'Details opens the plan on its own page');
  await p.goto(BASE + '/travel');
  await p.locator('[data-faq] summary').first().click();
  check(await until(() => p.locator('[data-faq] details').first().getByText('Nothing is booked').isVisible()), 'a question opens');
  await p.locator('[data-themes] a').first().click();
  await p.waitForURL('**/enquiry/travel?**');
  check(await until(async () => await p.locator('#travel-message').inputValue() === 'Honeymoons'), 'a kind of holiday is carried into the enquiry');
  await p.goto(BASE + '/');
  check(await p.locator('footer a[href="/enterprises/amul-distribution-retail"]').count() > 0, 'the fourth division in the footer');
  await p.goto(BASE + '/enquiry/travel');

  const languages = p.locator('header [data-languages]').first();
  await languages.locator('summary').click();
  check(await languages.locator('a').count() === locales.length && await languages.locator('a').first().isVisible(), 'the language list opens');
  await p.keyboard.press('Escape');
  check(await languages.getAttribute('open') === null, 'Escape closes the language list');
  await languages.locator('summary').click();
  await p.mouse.click(640, 700);
  check(await languages.getAttribute('open') === null, 'clicking elsewhere closes the language list');
  await languages.locator('summary').click();
  await languages.locator('a[hreflang=hi]').click();
  await p.waitForURL('**/hi/**');
  check(parsePath(new URL(p.url()).pathname).path === '/enquiry/travel', 'changing language stays on the same page');
  await p.close();
}

await Promise.all([guard('crawl', crawl), guard('forms', formTests), guard('ui', interface_), guard('ui', homeHero)]);
await guard('layout', layout);
await guard('admin', admin);
if (run('forms')) await db.query("delete from enquiries where data->>'name' in ('Test Person', 'Test Student')");
if (run('admin')) { await db.query("delete from users where email = 'editor@example.com'"); await db.query("delete from entries where slug like 'test-announcement%'"); }
await browser.close();
smtp.close();
await db.end();
console.log(`${passed} checks passed, ${failures.length} failed, ${Math.round((Date.now() - started) / 1000)} s`);
process.exit(failures.length ? 1 : 0);
