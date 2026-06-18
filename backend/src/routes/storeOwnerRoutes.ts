import { Router } from 'express';
import { getDashboard } from '../controllers/storeOwnerController';
import { authenticateJWT } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { UserRole } from '../models/User';

const router = Router();

// Apply auth and store_owner role requirements to all store owner routes
router.use(authenticateJWT, requireRole(UserRole.STORE_OWNER));

router.get('/dashboard', getDashboard);

export default router;
