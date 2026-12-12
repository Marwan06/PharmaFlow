import { Router } from 'express';
import { createEntity, dashboard, deleteEntity, getEntity, health, listEntities, searchEntities, updateEntity } from '../app/Http/Controllers/ApiController.js';
import { asyncHandler } from '../app/Http/Middleware/index.js';
import { requireAuth } from '../app/Http/Middleware/auth.js';

const router = Router();
router.get('/health', health);
router.get('/dashboard', requireAuth, asyncHandler(dashboard));
router.get('/search', requireAuth, asyncHandler(searchEntities));
router.route('/:type').get(requireAuth, asyncHandler(listEntities)).post(requireAuth, asyncHandler(createEntity));
router.route('/:type/:id').get(requireAuth, asyncHandler(getEntity)).put(requireAuth, asyncHandler(updateEntity)).delete(requireAuth, asyncHandler(deleteEntity));
export default router;
