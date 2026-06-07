import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const zodError = result.error as ZodError;
      const errors = zodError.issues.map((err) => ({
        field: err.path[0],
        message: err.message,
      }));

      res.status(400).json({
        message: 'Données invalides',
        errors,
      });
      return;
    }

    req.body = result.data;
    next();
  };
};