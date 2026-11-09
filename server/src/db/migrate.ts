import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db, pool } from './client.js';

// Works both from src/ (tsx) and dist/ (compiled) — migrations live in server/drizzle
const migrationsFolder = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../drizzle',
);

await migrate(db, { migrationsFolder });
console.log('Migrations applied');
await pool.end();
