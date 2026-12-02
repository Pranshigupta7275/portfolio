import jwt from "jsonwebtoken";
import crypto from "node:crypto";

interface TokenSubject {
  id: string;
  role: string;
}

export const signAccessToken = (user: TokenSubject): string =>
  jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET as string, {
    expiresIn: "15m",
  });

export const signRefreshToken = (user: TokenSubject): string =>
  jwt.sign({ sub: user.id }, process.env.JWT_REFRESH_SECRET as string, {
    expiresIn: "7d",
  });

export const hashToken = (token: string): string =>
  crypto.createHash("sha256").update(token).digest("hex");