import { Router } from 'express';
import { login, me, register } from '../app/Http/Controllers/AuthController.js';
import { requireAuth } from '../app/Http/Middleware/auth.js';
import { asyncHandler } from '../app/Http/Middleware/index.js';

const router = Router();
router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
router.get('/me', requireAuth, asyncHandler(me));
export default router;
