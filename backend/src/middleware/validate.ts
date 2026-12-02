import type { Request, Response, NextFunction } from "express";
import type { AnySchema } from "yup";
import { ValidationError } from "yup";
import { ApiError } from "../utils/ApiError.js";

export const validate = (schema: AnySchema) => {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    let validated: unknown;
    try {
      validated = await schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });
    } catch (err: unknown) {
      if (err instanceof ValidationError) {
        next(new ApiError(422, err.errors.join(", ") || "Invalid input"));
        return;
      }
      next(err);
      return;
    }
    req.body = validated;
    next();
  };
};