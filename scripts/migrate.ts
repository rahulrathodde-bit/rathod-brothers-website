import { readdirSync, readFileSync } from 'node:fs';
import pg from 'pg';

const dir = new URL('../db/', import.meta.url);
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query('create table if not exists migrations (name text primary key, at timestamptz not null default now())');
const done = new Set((await client.query('select name from migrations')).rows.map((r) => r.name));
for (const name of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) {
  if (done.has(name)) continue;
  await client.query('begin');
  await client.query(readFileSync(new URL(name, dir), 'utf8'));
  await client.query('insert into migrations (name) values ($1)', [name]);
  await client.query('commit');
  console.log('Applied', name);
}
await client.end();
console.log('Database is up to date.');
