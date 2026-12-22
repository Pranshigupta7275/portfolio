import type { Request, Response } from "express";
import Profile from "../models/Profile.js";
import type { IProfile, ProfileDocument } from "../models/Profile.js";
import { ApiError } from "../utils/ApiError.js";
import type { UpdateProfileInput } from "../validators/profile.validator.js";

// Returns the document without Mongoose's internal __v field.
function toResponse(profile: ProfileDocument): Record<string, unknown> {
  const data: Record<string, unknown> = { ...profile.toObject() };
  delete data.__v;
  return data;
}

export async function getProfile(_req: Request, res: Response): Promise<void> {
  const profile = await Profile.findOne().select("-__v").lean<IProfile>();
  if (!profile) {
    throw new ApiError(404, "Profile not found");
  }
  res.json({ success: true, data: profile });
}

export async function updateProfile(
  req: Request<Record<string, string>, unknown, UpdateProfileInput>,
  res: Response
): Promise<void> {
  const profile = await Profile.findOneAndUpdate({}, req.body, {
    upsert: true,
    returnDocument: 'after',
    runValidators: true,
  });
  if (!profile) {
    throw new ApiError(500, "Profile could not be saved");
  }
  res.json({ success: true, data: toResponse(profile) });
}
