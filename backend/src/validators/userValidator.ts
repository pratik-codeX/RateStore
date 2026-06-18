import { body } from 'express-validator';

export const createRatingValidator = [
  body('storeId')
    .notEmpty().withMessage('storeId is required')
    .isUUID().withMessage('Valid storeId UUID is required'),
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be an integer between 1 and 5'),
];

export const updateRatingValidator = [
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be an integer between 1 and 5'),
];
