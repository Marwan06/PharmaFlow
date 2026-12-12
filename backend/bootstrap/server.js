import { createApp } from '../app/app.js';
import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../database/connection.js';

const app = createApp();
const server = app.listen(env.port, '0.0.0.0', async () => {
  try {
    await connectDatabase();
    console.log(`PDMS API listening on http://localhost:${env.port}`);
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`);
    if (env.nodeEnv !== 'test') process.exit(1);
  }
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, async () => { await disconnectDatabase(); server.close(() => process.exit(0)); });
}
