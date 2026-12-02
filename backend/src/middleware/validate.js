import { ValidationError } from "yup";
import { ApiError } from "../utils/ApiError.js";

export function validate(schema) {
  return async (req, res, next) => {
    let validated;
    try {
      validated = await schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });
    } catch (err) {
      if (err instanceof ValidationError) {
        return next(new ApiError(422, err.errors.join(", ") || "Invalid input"));
      }
      return next(err);
    }
    req.body = validated;
    next();
  };
}