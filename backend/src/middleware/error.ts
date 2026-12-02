import type { ErrorRequestHandler, Request, Response } from "express";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors as Record<string, { message: string }>).map((e) => e.message);
    return res.status(422).json({ success: false, message: messages.join(", ") });
  }

  if (err.name === "MongoServerError" && (err as { code?: number }).code === 11000) {
    const field = Object.keys((err as { keyValue?: Record<string, unknown> }).keyValue ?? {})[0];
    return res.status(409).json({ success: false, message: `${field} already exists` });
  }
  if (typeof err === "object" && err !== null && (err as { type?: string }).type === "entity.parse.failed") {
  return res.status(400).json({ success: false, message: "Request body is not valid JSON" });
}

  console.error(err);
  return res.status(500).json({ success: false, message: "Internal server error" });
};

export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Route not found" });
};