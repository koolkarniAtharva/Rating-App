import express from 'express';
import { storeController } from '../controllers/storeController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createStoreSchema } from '../validators/schemas.js';

const router = express.Router();

// Admin only
router.post('/', authenticate, authorize('ADMIN'), validate(createStoreSchema), storeController.createStore);

// Authenticated users can view stores
router.get('/', authenticate, storeController.getStores);
router.get('/:id', authenticate, storeController.getStoreById);

export default router;
