import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localPath, locales, parsePath } from '../src/i18n/routes.ts';
import { forms, formNames, validate } from '../src/lib/forms.ts';
import { hashPassword, verifyPassword } from '../src/lib/password.ts';
import { youtubeId } from '../src/lib/youtube.ts';

const today = '2027-01-10';
const travel = { category: 'air', name: 'Asha', phone: '+91 98765 43210', email: 'a@example.com', travellers: '2', from: 'Mumbai', to: 'Dubai', depart: '2027-01-12', return: '2027-01-20' };
const errorsFor = (o: Record<string, string>) => validate('travel', { ...travel, ...o }, {}, today).errors;

test('translated addresses convert both ways', () => {
  for (const l of locales) for (const p of ['/', '/about', '/travel/car-rentals', '/enquiry/travel', '/legal/privacy']) assert.deepEqual(parsePath(localPath(l, p)), { locale: l, path: p });
  assert.equal(localPath('hi', '/enquiry/travel?category=air'), '/hi/poochhtachh/travel?category=air');
  assert.equal(localPath('kn', '/contact#mumbai'), '/kn/samparka#mumbai');
});
test('a complete travel enquiry is accepted', () => assert.deepEqual(errorsFor({}), {}));
test('every form reports its required fields when empty', () => {
  for (const f of formNames) assert.deepEqual(Object.keys(validate(f, {}, {}, today).errors), forms[f].filter((x) => x.required).map((x) => x.name));
});
test('bad values are explained', () => {
  assert.deepEqual(errorsFor({ phone: '12345' }), { phone: 'e_phone' });
  assert.deepEqual(errorsFor({ phone: 'call me 9876543210' }), { phone: 'e_phone' });
  assert.deepEqual(errorsFor({ email: 'a@b' }), { email: 'e_email' });
  assert.deepEqual(errorsFor({ email: 'a@b.com, c@d.com' }), { email: 'e_email' });
  assert.deepEqual(errorsFor({ travellers: '0' }), { travellers: 'e_number' });
  assert.deepEqual(errorsFor({ depart: '2027-01-09' }), { depart: 'e_date' });
  assert.deepEqual(errorsFor({ return: '2027-01-11' }), { return: 'e_return' });
  assert.deepEqual(errorsFor({ category: 'rocket' }), { category: 'e_required' });
  assert.deepEqual(errorsFor({ message: 'x'.repeat(2001) }), { message: 'e_long' });
});
test('travel today is allowed and return is optional', () => assert.deepEqual(errorsFor({ depart: today, return: '' }), {}));
test('course choices come from the list given', () => {
  const base = { name: 'A', phone: '9876543210', qualification: '12th', city: 'Vijayapura' };
  assert.deepEqual(validate('admission', { ...base, course: 'Diploma X' }, { course: ['Diploma X'] }, today).errors, {});
  assert.deepEqual(validate('admission', { ...base, course: 'Other' }, { course: ['Diploma X'] }, today).errors, { course: 'e_required' });
});
test('passwords verify only when they match', () => {
  const h = hashPassword('a long password');
  assert.ok(verifyPassword('a long password', h));
  assert.ok(!verifyPassword('a long passwore', h));
});
test('YouTube links', () => {
  for (const u of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/dQw4w9WgXcQ?si=x', 'https://m.youtube.com/watch?a=b&v=dQw4w9WgXcQ', 'https://youtube.com/shorts/dQw4w9WgXcQ']) assert.equal(youtubeId(u), 'dQw4w9WgXcQ');
  assert.equal(youtubeId('https://example.com/watch?v=dQw4w9WgXcQ'), null);
});
