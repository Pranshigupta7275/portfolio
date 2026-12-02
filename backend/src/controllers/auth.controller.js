import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { signAccessToken, signRefreshToken, hashToken, verifyRefreshToken } from "../utils/tokens.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "strict",
  path: "/api/auth",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function userResponse(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

export async function login(req, res, next) {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password +refreshTokenHash");
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const match = await user.comparePassword(password);
  if (!match) {
    throw new ApiError(401, "Invalid credentials");
  }

  const payload = { id: user._id, email: user.email, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);
  res.json({ success: true, accessToken, user: userResponse(user) });
}

export async function refresh(req, res, next) {
  const refreshToken = req.cookies?.refreshToken;
  if (!refreshToken) {
    throw new ApiError(401, "No refresh token");
  }

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new ApiError(401, "Invalid refresh token");
  }

  const user = await User.findById(payload.id).select("+refreshTokenHash");
  if (!user || !user.refreshTokenHash) {
    throw new ApiError(401, "Invalid refresh token");
  }

  const storedHash = user.refreshTokenHash;
  const incomingHash = hashToken(refreshToken);
  if (storedHash !== incomingHash) {
    user.refreshTokenHash = null;
    await user.save();
    throw new ApiError(401, "Invalid refresh token");
  }

  const newPayload = { id: user._id, email: user.email, role: user.role };
  const newAccessToken = signAccessToken(newPayload);
  const newRefreshToken = signRefreshToken(newPayload);

  user.refreshTokenHash = hashToken(newRefreshToken);
  await user.save();

  res.cookie("refreshToken", newRefreshToken, COOKIE_OPTIONS);
  res.json({ success: true, accessToken: newAccessToken, user: userResponse(user) });
}

export async function logout(req, res, next) {
  const refreshToken = req.cookies?.refreshToken;
  if (refreshToken) {
    try {
      const payload = verifyRefreshToken(refreshToken);
      const user = await User.findById(payload.id);
      if (user) {
        user.refreshTokenHash = null;
        await user.save();
      }
    } catch {
    }
  }

  res.clearCookie("refreshToken", { ...COOKIE_OPTIONS, maxAge: 0 });
  res.json({ success: true, message: "Logged out" });
}

export async function me(req, res, next) {
  res.json({ success: true, user: userResponse(req.user) });
}