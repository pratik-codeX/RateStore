import { body } from 'express-validator';
import { registerValidator } from './authValidator';
import { UserRole } from '../models/User';

export const createUserValidator = [
  ...registerValidator,
  body('role')
    .notEmpty().withMessage('Role is required')
    .isIn(Object.values(UserRole)).withMessage('Invalid role'),
];

export const createStoreValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Store name is required')
    .isLength({ min: 20, max: 60 }).withMessage('Name must be between 20 and 60 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Valid email is required'),
  body('address')
    .optional()
    .isString(),
  body('owner_id')
    .optional()
    .isUUID().withMessage('owner_id must be a valid UUID'),
];
