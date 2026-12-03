import type { Request, Response } from "express";
import Skill from "../models/Skill.js";
import type { ISkill, SkillDocument } from "../models/Skill.js";
import { ApiError } from "../utils/ApiError.js";
import type { CreateSkillInput, UpdateSkillInput } from "../validators/skill.validator.js";

// Returns the document without Mongoose's internal __v field.
function toResponse(skill: SkillDocument): Record<string, unknown> {
  const data: Record<string, unknown> = { ...skill.toObject() };
  delete data.__v;
  return data;
}

export async function listSkills(_req: Request, res: Response): Promise<void> {
  const skills = await Skill.find()
    .select("-__v")
    .sort({ category: 1, order: 1 })
    .lean<ISkill[]>();
  res.json({ success: true, data: skills });
}

export async function createSkill(
  req: Request<Record<string, string>, unknown, CreateSkillInput>,
  res: Response
): Promise<void> {
  // A duplicate name in the same category throws 11000; errorHandler maps it to 409.
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: toResponse(skill) });
}

export async function updateSkill(
  req: Request<{ id: string }, unknown, UpdateSkillInput>,
  res: Response
): Promise<void> {
  const skill = await Skill.findById(req.params.id);
  if (!skill) {
    throw new ApiError(404, "Skill not found");
  }
  Object.assign(skill, req.body);
  await skill.save();
  res.json({ success: true, data: toResponse(skill) });
}

export async function deleteSkill(req: Request<{ id: string }>, res: Response): Promise<void> {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    throw new ApiError(404, "Skill not found");
  }
  res.json({ success: true });
}