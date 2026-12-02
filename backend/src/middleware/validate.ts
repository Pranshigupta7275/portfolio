import type { Request, Response, NextFunction } from "express";
import type { AnySchema } from "yup";
import { ValidationError } from "yup";
import { ApiError } from "../utils/ApiError.js";

export const validate = (schema: AnySchema) => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const validated = await schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });
      req.body = validated;
      next();
    } catch (err: unknown) {
      if (err instanceof ValidationError) {
        const message = err.errors.join(", ") || "Invalid input";
        return next(new ApiError(422, message));
      }
      return next(err);
    }
  };
};