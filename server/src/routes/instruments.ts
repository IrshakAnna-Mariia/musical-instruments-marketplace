import { Router } from 'express';
import type { InstrumentRepository } from '../repositories/instruments.js';

export const instrumentsRouter = (repo: InstrumentRepository) => {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await repo.list());
  });

  return router;
};
