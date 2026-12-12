import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { User } from '../Models/User.js';
import { AppError } from '../Exceptions/AppError.js';

function publicUser(user) { return { id: user._id.toString(), name: user.name, email: user.email, role: user.role }; }
function tokenFor(user) { return jwt.sign({ sub: user._id.toString(), role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn }); }

export const authService = {
  async register({ name, email, password }) {
    if (!env.allowPublicRegistration) throw new AppError('New account registration is disabled. Contact your administrator.', 403);
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string' || !name.trim() || !email?.trim() || !password || password.length < 8) throw new AppError('Name, email, and a password of at least 8 characters are required.', 422);
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || name.trim().length > 100 || password.length > 128) throw new AppError('Please provide valid account details.', 422);
    if (await User.exists({ email: normalizedEmail })) throw new AppError('Email is already registered.', 409);
    let user;
    try { user = await User.create({ name: name.trim(), email: normalizedEmail, passwordHash: await bcrypt.hash(password, 12), role: 'staff' }); }
    catch (error) { if (error.code === 11000) throw new AppError('Email is already registered.', 409); throw error; }
    return { token: tokenFor(user), user: publicUser(user) };
  },
  async login({ email, password } = {}) {
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 128) throw new AppError('Email or password is incorrect.', 401);
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
    if (!user || !user.active || !(await bcrypt.compare(password || '', user.passwordHash))) throw new AppError('Email or password is incorrect.', 401);
    return { token: tokenFor(user), user: publicUser(user) };
  },
  me(user) { return publicUser(user); },
};
