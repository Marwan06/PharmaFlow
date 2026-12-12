import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';
import apiRoutes from '../routes/api.js';
import authRoutes from '../routes/auth.js';
import webRoutes from '../routes/web.js';
import { errorHandler, notFound } from './Http/Middleware/index.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: env.clientUrl.split(',').map((value) => value.trim()), credentials: false }));
  app.use(express.json({ limit: '64kb' }));
  app.use(mongoSanitize({ replaceWith: '_' }));
  app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: 'draft-7', legacyHeaders: false, message: { success: false, error: 'Too many authentication attempts. Please wait and try again.' } }));
  app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 180, standardHeaders: 'draft-7', legacyHeaders: false }));
  app.use(morgan(env.logLevel));
  app.use('/', webRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api', apiRoutes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
