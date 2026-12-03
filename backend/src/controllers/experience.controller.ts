import type { Request, Response } from "express";
import Experience from "../models/Experience.js";
import type { IExperience, ExperienceDocument } from "../models/Experience.js";
import { ApiError } from "../utils/ApiError.js";
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "../validators/experience.validator.js";

// Returns the document without Mongoose's internal __v field.
function toResponse(experience: ExperienceDocument): Record<string, unknown> {
  const data: Record<string, unknown> = { ...experience.toObject() };
  delete data.__v;
  return data;
}

export async function listExperience(_req: Request, res: Response): Promise<void> {
  // Most recent roles first within the same manual order.
  const experiences = await Experience.find()
    .select("-__v")
    .sort({ order: 1, startDate: -1 })
    .lean<IExperience[]>();
  res.json({ success: true, data: experiences });
}

export async function createExperience(
  req: Request<Record<string, string>, unknown, CreateExperienceInput>,
  res: Response
): Promise<void> {
  const experience = await Experience.create(req.body);
  res.status(201).json({ success: true, data: toResponse(experience) });
}

export async function updateExperience(
  req: Request<{ id: string }, unknown, UpdateExperienceInput>,
  res: Response
): Promise<void> {
  const experience = await Experience.findById(req.params.id);
  if (!experience) {
    throw new ApiError(404, "Experience not found");
  }
  // Object.assign merges the patch onto the stored values, then save() re-runs
  // validation, so the pre-validate hook sees start and end together even when
  // the PATCH only sent one of them.
  Object.assign(experience, req.body);
  await experience.save();
  res.json({ success: true, data: toResponse(experience) });
}

export async function deleteExperience(req: Request<{ id: string }>, res: Response): Promise<void> {
  const experience = await Experience.findByIdAndDelete(req.params.id);
  if (!experience) {
    throw new ApiError(404, "Experience not found");
  }
  res.json({ success: true });
}
