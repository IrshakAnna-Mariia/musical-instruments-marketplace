import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import type { Instrument } from '../features/instruments/types';

export const instrumentsFixture: Instrument[] = [
  {
    id: 1,
    name: 'Fender Stratocaster',
    category: 'Guitar',
    description: 'Classic electric guitar',
    priceCents: 129900,
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Yamaha P-125',
    category: 'Keyboard',
    description: null,
    priceCents: 64900,
    createdAt: '2026-01-02T00:00:00Z',
  },
];

// Default handlers; override per test with server.use(...)
export const handlers = [
  http.get('*/api/instruments', () => HttpResponse.json(instrumentsFixture)),
];

export const server = setupServer(...handlers);
