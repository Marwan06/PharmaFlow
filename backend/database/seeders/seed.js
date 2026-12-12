import bcrypt from 'bcryptjs';
import { connectDatabase, disconnectDatabase } from '../connection.js';
import { User } from '../../app/Models/User.js';

await connectDatabase();
const email = process.env.SEED_ADMIN_EMAIL;
const password = process.env.SEED_ADMIN_PASSWORD;
if (!password || password.length < 12) throw new Error('Set SEED_ADMIN_PASSWORD to a unique password of at least 12 characters in backend/.env.');
const adminName = process.env.SEED_ADMIN_NAME;
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !adminName || adminName.trim().length > 100) throw new Error('Set a valid SEED_ADMIN_EMAIL and SEED_ADMIN_NAME in backend/.env.');
await User.updateOne(
  { email },
  { $set: { name: adminName, email, role: 'admin', active: true, passwordHash: await bcrypt.hash(password, 12) } },
  { upsert: true },
);
console.log(`Admin account is ready for ${email}. No sample records were inserted or deleted.`);
await disconnectDatabase();
