import { Router } from 'express';
import { param } from 'express-validator';
import { getStores, createRating, updateRating } from '../controllers/userController';
import { createRatingValidator, updateRatingValidator } from '../validators/userValidator';
import { validationHandler } from '../middleware/validationHandler';
import { authenticateJWT, optionalAuthJWT } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

// GET /api/stores (public or authenticated)
router.get('/stores', optionalAuthJWT, getStores);

// POST /api/ratings (requires auth, role=user)
router.post(
  '/ratings', 
  authenticateJWT, 
  requireRole(UserRole.USER), 
  createRatingValidator, 
  validationHandler, 
  createRating
);

// PUT /api/ratings/:storeId (requires auth, role=user)
router.put(
  '/ratings/:storeId', 
  authenticateJWT, 
  requireRole(UserRole.USER), 
  param('storeId').isUUID().withMessage('Invalid storeId format'),
  updateRatingValidator, 
  validationHandler, 
  updateRating
);

export default router;
