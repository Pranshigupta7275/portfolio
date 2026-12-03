import type { Request, Response, CookieOptions } from "express";
import User from "../models/User.js";
import type { UserDocument } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { signAccessToken, signRefreshToken, hashToken, verifyRefreshToken } from "../utils/tokens.js";
import type { RefreshPayload } from "../utils/tokens.js";
import type { LoginInput } from "../validators/auth.validator.js";
import { env } from "../config/env.js";

const COOKIE_NAME = "refreshToken";

const COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  path: "/api/auth",
  secure: env.isProduction,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function readRefreshCookie(req: Request): string | undefined {
  const value: unknown = req.cookies?.refreshToken;
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function userResponse(user: UserDocument) {
  return { id: String(user._id), name: user.name, email: user.email, role: user.role };
}

export async function login(
  req: Request<Record<string, string>, unknown, LoginInput>,
  res: Response
): Promise<void> {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password +refreshTokenHash");
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  const tokenUser = { id: String(user._id), role: user.role };
  const accessToken = signAccessToken(tokenUser);
  const refreshToken = signRefreshToken(tokenUser);

  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);
  res.json({ success: true, accessToken, user: userResponse(user) });
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const token = readRefreshCookie(req);
  if (!token) {
    throw new ApiError(401, "No refresh token");
  }

  let payload: RefreshPayload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw new ApiError(401, "Invalid refresh token");
  }

  const user = await User.findById(payload.sub).select("+refreshTokenHash");
  if (!user || !user.refreshTokenHash) {
    throw new ApiError(401, "Invalid refresh token");
  }

  // A valid signature with a different stored hash means this token was already rotated.
  if (user.refreshTokenHash !== hashToken(token)) {
    user.refreshTokenHash = undefined;
    await user.save();
    throw new ApiError(401, "Invalid refresh token");
  }

  const tokenUser = { id: String(user._id), role: user.role };
  const accessToken = signAccessToken(tokenUser);
  const newRefreshToken = signRefreshToken(tokenUser);

  user.refreshTokenHash = hashToken(newRefreshToken);
  await user.save();

  res.cookie(COOKIE_NAME, newRefreshToken, COOKIE_OPTIONS);
  res.json({ success: true, accessToken, user: userResponse(user) });
}

export async function logout(req: Request, res: Response): Promise<void> {
  const token = readRefreshCookie(req);
  if (token) {
    try {
      const payload = verifyRefreshToken(token);
      const user = await User.findById(payload.sub);
      if (user) {
        user.refreshTokenHash = undefined;
        await user.save();
      }
    } catch {
      // Expired or invalid token: nothing to revoke. Logout still succeeds.
    }
  }

  res.clearCookie(COOKIE_NAME, { ...COOKIE_OPTIONS, maxAge: 0 });
  res.json({ success: true, message: "Logged out" });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new ApiError(401, "Not authenticated");
  }
  res.json({ success: true, user: req.user });
}
