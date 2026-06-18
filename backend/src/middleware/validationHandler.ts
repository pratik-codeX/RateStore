import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const validationHandler = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorArray = errors.array() as any[];
    
    const paramError = errorArray.find(err => err.location === 'params');
    if (paramError) {
      return res.status(400).json({ success: false, message: 'Invalid UUID in route params' });
    }
    
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errorArray.map(err => ({ field: err.path || err.param, message: err.msg }))
    });
  }
  next();
};
