// Usage: npm run admin:create -- you@example.com "Your Name" ["password"]
// Without a password, a strong one is generated and printed once. Also resets an existing user's password.
import { randomBytes } from 'node:crypto';
import pg from 'pg';
import { hashPassword } from '../src/lib/password.ts';

const [email, name, given] = process.argv.slice(2);
if (!email || !name) {
  console.error('Usage: npm run admin:create -- you@example.com "Your Name" ["password"]');
  process.exit(1);
}
const password = given ?? randomBytes(12).toString('base64url');
if (password.length < 12) {
  console.error('Use at least 12 characters.');
  process.exit(1);
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const { rows } = await client.query(
  `insert into users (email, name, role, password_hash) values ($1, $2, 'admin', $3)
   on conflict (email) do update set name = excluded.name, role = 'admin', password_hash = excluded.password_hash returning id`,
  [email.toLowerCase(), name, hashPassword(password)],
);
await client.query('delete from sessions where user_id = $1', [rows[0].id]);
await client.end();
console.log(`Admin ready: ${email}`);
if (!given) console.log(`Password (shown once): ${password}`);
