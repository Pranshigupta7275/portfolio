import type { Request } from "express";
import type { TokenSubject } from "../utils/tokens.js";

declare global {
  namespace Express {
    interface Request {
      user?: TokenSubject;
    }
  }
}

export {};