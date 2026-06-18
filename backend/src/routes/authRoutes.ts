import { Router } from 'express';
import { registerUser, loginUser, changePassword } from '../controllers/authController';
import { registerValidator, loginValidator, changePasswordValidator } from '../validators/authValidator';
import { validationHandler } from '../middleware/validationHandler';
import { authenticateJWT } from '../middleware/authMiddleware';

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  registerValidator,
  validationHandler,
  registerUser
);

// POST /api/auth/login
router.post(
  '/login',
  loginValidator,
  validationHandler,
  loginUser
);

// PUT /api/auth/change-password
router.put(
  '/change-password',
  authenticateJWT,
  changePasswordValidator,
  validationHandler,
  changePassword
);

export default router;
