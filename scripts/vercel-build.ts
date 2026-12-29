// Build step on Vercel: prepares the database, then builds the website.
// The starting content is loaded once only, so edits made in the dashboard are never overwritten.
import { spawnSync } from 'node:child_process';
import pg from 'pg';

function run(cmd: string, args: string[]) {
  const r = spawnSync(cmd, args, { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (process.env.DATABASE_URL) {
  run('node', ['scripts/migrate.ts']);
  run('node', ['scripts/seed.ts']);
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (email && password) {
    const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();
    const known = (await client.query('select 1 from users limit 1')).rowCount;
    await client.end();
    if (!known) run('node', ['scripts/create-admin.ts', email, 'Administrator', password]);
  }
} else {
  console.warn('DATABASE_URL is not set. The build continues, but pages need a database to open.');
}
run('npx', ['next', 'build']);
