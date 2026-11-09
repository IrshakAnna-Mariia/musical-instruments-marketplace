import { db, pool } from './client.js';
import { instruments, type NewInstrument } from './schema.js';

const data: NewInstrument[] = [
  {
    name: 'Fender Stratocaster',
    category: 'Guitar',
    description: 'Classic electric guitar',
    priceCents: 129900,
  },
  {
    name: 'Yamaha P-125',
    category: 'Keyboard',
    description: 'Digital piano, 88 weighted keys',
    priceCents: 64900,
  },
  { name: 'Pearl Export', category: 'Drums', description: '5-piece drum kit', priceCents: 79900 },
];

const existing = await db.$count(instruments);
if (existing === 0) {
  await db.insert(instruments).values(data);
  console.log(`Seeded ${data.length} instruments`);
} else {
  console.log('Instruments table is not empty, skipping seed');
}
await pool.end();
