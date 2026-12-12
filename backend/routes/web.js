import { Router } from 'express';

const router = Router();
router.get('/', (req, res) => res.json({ name: 'PDMS API', health: '/api/health' }));
export default router;
