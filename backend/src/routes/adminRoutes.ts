import { Router } from 'express';
import { param } from 'express-validator';
import { authenticateJWT } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';
import { validationHandler } from '../middleware/validationHandler';
import { createUserValidator, createStoreValidator } from '../validators/adminValidator';
import {
  getDashboard,
  createUser,
  getUsers,
  getUserById,
  createStore,
  getStores
} from '../controllers/adminController';

const router = Router();

// Apply auth and admin role requirements to all admin routes
router.use(authenticateJWT, requireRole(UserRole.ADMIN));

router.get('/dashboard', getDashboard);

router.post('/users', createUserValidator, validationHandler, createUser);
router.get('/users', getUsers);
router.get('/users/:id', param('id').isUUID().withMessage('Invalid UUID'), validationHandler, getUserById);

router.post('/stores', createStoreValidator, validationHandler, createStore);
router.get('/stores', getStores);

export default router;
