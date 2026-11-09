import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from './app.js';
import type { Instrument } from './db/schema.js';

const sample: Instrument = {
  id: 1,
  name: 'Fender Stratocaster',
  category: 'Guitar',
  description: null,
  priceCents: 129900,
  createdAt: new Date('2026-01-01T00:00:00Z'),
};

const buildApp = (overrides: Partial<Parameters<typeof createApp>[0]> = {}) =>
  createApp({
    pingDb: vi.fn().mockResolvedValue(undefined),
    instruments: { list: vi.fn().mockResolvedValue([sample]) },
    ...overrides,
  });

describe('GET /api/health', () => {
  it('returns ok when the database is reachable', async () => {
    const res = await request(buildApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', db: 'up' });
  });

  it('returns 503 when the database is down', async () => {
    const app = buildApp({ pingDb: vi.fn().mockRejectedValue(new Error('down')) });
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body.db).toBe('down');
  });
});

describe('GET /api/instruments', () => {
  it('returns the list of instruments', async () => {
    const res = await request(buildApp()).get('/api/instruments');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe('Fender Stratocaster');
  });

  it('returns 500 when the repository fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const app = buildApp({
      instruments: { list: vi.fn().mockRejectedValue(new Error('boom')) },
    });
    const res = await request(app).get('/api/instruments');
    expect(res.status).toBe(500);
  });
});

describe('unknown routes', () => {
  it('returns 404 JSON', async () => {
    const res = await request(buildApp()).get('/api/nope');
    expect(res.status).toBe(404);
  });
});
