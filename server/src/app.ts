import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import type { InstrumentRepository } from './repositories/instruments.js';
import { healthRouter } from './routes/health.js';
import { instrumentsRouter } from './routes/instruments.js';

export interface AppDeps {
  pingDb: () => Promise<void>;
  instruments: InstrumentRepository;
  corsOrigin?: string;
}

export const createApp = ({ pingDb, instruments, corsOrigin }: AppDeps) => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.use('/api/health', healthRouter(pingDb));
  app.use('/api/instruments', instrumentsRouter(instruments));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  };
  app.use(errorHandler);

  return app;
};
