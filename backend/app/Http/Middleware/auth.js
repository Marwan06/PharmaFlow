import jwt from 'jsonwebtoken';
import { env } from '../../../config/env.js';
import { AppError } from '../../Exceptions/AppError.js';
import { User } from '../../Models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new AppError('Authentication required.', 401);
    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(payload.sub).lean();
    if (!user || !user.active) throw new AppError('User is not active.', 401);
    req.user = user;
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError('Invalid or expired session.', 401));
  }
}
