import { authService } from '../../Services/AuthService.js';

const send = (res, data, status = 200) => res.status(status).json({ success: true, data });
export const register = async (req, res) => send(res, await authService.register(req.body || {}), 201);
export const login = async (req, res) => send(res, await authService.login(req.body || {}));
export const me = async (req, res) => send(res, authService.me(req.user));
