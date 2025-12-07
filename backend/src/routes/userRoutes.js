import express from 'express';
import { userController } from '../controllers/userController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createUserSchema } from '../validators/schemas.js';

const router = express.Router();

// Admin only routes
router.post('/', authenticate, authorize('ADMIN'), validate(createUserSchema), userController.createUser);
router.get('/', authenticate, authorize('ADMIN'), userController.getUsers);
router.get('/:id', authenticate, authorize('ADMIN'), userController.getUserById);

export default router;
