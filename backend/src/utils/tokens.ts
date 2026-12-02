import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { env } from "../config/env.js";

export interface TokenUser {
  id: string;
  role: string;
}

export interface AccessPayload {
  sub: string;
  role: string;
}

export interface RefreshPayload {
  sub: string;
} 
export const signAccessToken = (user: TokenUser): string =>
  jwt.sign({ sub: user.id, role: user.role }, env.JWT_ACCESS_SECRET, { expiresIn: "15m" });

export const signRefreshToken = (user: TokenUser): string =>
  jwt.sign({ sub: user.id }, env.JWT_REFRESH_SECRET, { expiresIn: "7d" });

// Throws if the token is invalid or expired. The controller turns that into a 401.
export const verifyRefreshToken = (token: string): RefreshPayload => {
  const payload = jwt.verify(token, env.JWT_REFRESH_SECRET);
  if (typeof payload === "string" || typeof payload.sub !== "string") {
    throw new Error("Invalid refresh token payload");
  }
  return { sub: payload.sub };
};
export const verifyAccessToken = (token: string): AccessPayload => {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
  if (typeof payload === "string" || typeof payload.sub !== "string") {
    throw new Error("Invalid access token payload");
  }
  return { sub: payload.sub, role: String(payload.role ?? "") };
};

export const hashToken = (token: string): string =>
  crypto.createHash("sha256").update(token).digest("hex");