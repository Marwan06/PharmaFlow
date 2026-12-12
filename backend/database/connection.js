import mongoose from 'mongoose';
import { assertEnvironment, env } from '../config/env.js';

export async function connectDatabase() {
  assertEnvironment();
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 10000 });
  return mongoose.connection;
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}
