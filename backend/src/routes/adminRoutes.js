import express from 'express';
import { adminController } from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/ratings', authenticate, authorize('ADMIN'), adminController.getAllRatings);

export default router;
