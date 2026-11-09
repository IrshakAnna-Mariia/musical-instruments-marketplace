import { desc } from 'drizzle-orm';
import type { Database } from '../db/client.js';
import { instruments, type Instrument } from '../db/schema.js';

export interface InstrumentRepository {
  list(): Promise<Instrument[]>;
}

export const createInstrumentRepository = (db: Database): InstrumentRepository => ({
  list: () => db.select().from(instruments).orderBy(desc(instruments.createdAt)),
});
