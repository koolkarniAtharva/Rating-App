import express from 'express';
import { dashboardController } from '../controllers/dashboardController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/admin/stats', authenticate, authorize('ADMIN'), dashboardController.getAdminStats);

export default router;
