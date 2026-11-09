import { sql } from 'drizzle-orm';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { db, pool } from './db/client.js';
import { createInstrumentRepository } from './repositories/instruments.js';

const app = createApp({
  pingDb: async () => {
    await db.execute(sql`select 1`);
  },
  instruments: createInstrumentRepository(db),
  corsOrigin: env.CORS_ORIGIN,
});

const server = app.listen(env.PORT, () => {
  console.log(`Server listening on http://localhost:${env.PORT}`);
});

const shutdown = () => {
  server.close(() => {
    void pool.end().then(() => process.exit(0));
  });
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
