import pg from 'pg';

const g = globalThis as unknown as { rbPool?: pg.Pool };

export function pool(): pg.Pool {
  if (!g.rbPool) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
    g.rbPool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 });
  }
  return g.rbPool;
}

export async function q<T extends pg.QueryResultRow = pg.QueryResultRow>(text: string, values: unknown[] = []) {
  return (await pool().query<T>(text, values)).rows;
}
