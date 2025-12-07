import express from 'express';
import { ratingController } from '../controllers/ratingController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { ratingSchema } from '../validators/schemas.js';

const router = express.Router();

// Normal users can rate
router.post('/stores/:storeId/rate', authenticate, authorize('NORMAL_USER'), validate(ratingSchema), ratingController.submitRating);
router.put('/stores/:storeId/rate', authenticate, authorize('NORMAL_USER'), validate(ratingSchema), ratingController.updateRating);

// Store owners can view their store's ratings
router.get('/my-store', authenticate, authorize('STORE_OWNER'), ratingController.getMyStoreRatings);

// Admin can view any store's ratings
router.get('/stores/:storeId', authenticate, authorize('ADMIN', 'STORE_OWNER'), ratingController.getStoreRatings);

export default router;
