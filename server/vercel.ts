import { getRequestListener } from '@hono/node-server';
import pg from 'pg';
import { createApp } from './app.ts';
import { openPostgres } from './db.ts';

pg.types.setTypeParser(20, Number); // BIGINT holds ids and milliseconds, all below 2^53
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 10_000 });
pool.on('error', (e) => console.error(e)); // an idle connection that the database closed must not stop the process
export default getRequestListener(createApp(openPostgres(pool)).fetch);
