import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(currentDirectory, '../.env') });

const required = ['MONGODB_URI'];

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  mongodbUri: process.env.MONGODB_URI || '',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  logLevel: process.env.LOG_LEVEL || 'dev',
  jwtSecret: process.env.JWT_SECRET || '',
  allowPublicRegistration: process.env.ALLOW_PUBLIC_REGISTRATION === 'true',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

export function assertEnvironment({ requireDatabase = true } = {}) {
  if (requireDatabase && !env.mongodbUri) throw new Error(`Missing environment variable: ${required.join(', ')}`);
  if (!env.jwtSecret || env.jwtSecret.length < 32 || /example|replace|generate|change-this/i.test(env.jwtSecret)) throw new Error('Set JWT_SECRET to a randomly generated secret with at least 32 characters.');
  if (env.nodeEnv === 'production' && env.clientUrl.includes('localhost')) throw new Error('Set CLIENT_URL to the production frontend origin.');
}
