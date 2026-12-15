import type { Request, Response } from "express";
import Project from "../models/Project.js";
import type { IProject, ProjectDocument } from "../models/Project.js";
import { ApiError } from "../utils/ApiError.js";
import type { CreateProjectInput, UpdateProjectInput } from "../validators/project.validator.js";

// Returns the document without Mongoose's internal __v field.
function toResponse(project: ProjectDocument): Record<string, unknown> {
  const data: Record<string, unknown> = { ...project.toObject() };
  delete data.__v;
  return data;
}

export async function listProjects(_req: Request, res: Response): Promise<void> {
  const projects = await Project.find()
    .select("-__v")
    .sort({ order: 1, createdAt: -1 })
    .lean<IProject[]>();
  res.json({ success: true, data: projects });
}

export async function getProjectBySlug(req: Request<{ slug: string }>, res: Response): Promise<void> {
  const project = await Project.findOne({ slug: req.params.slug })
    .select("-__v")
    .lean<IProject>();
  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  res.json({ success: true, data: project });
}

export async function createProject(
  req: Request<Record<string, string>, unknown, CreateProjectInput>,
  res: Response
): Promise<void> {
  const project = await Project.create(req.body);
  res.status(201).json({ success: true, data: toResponse(project) });
}

export async function updateProject(
  req: Request<{ id: string }, unknown, UpdateProjectInput>,
  res: Response
): Promise<void> {
  const project = await Project.findById(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  Object.assign(project, req.body);
  await project.save();
  res.json({ success: true, data: toResponse(project) });
}

export async function deleteProject(req: Request<{ id: string }>, res: Response): Promise<void> {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    throw new ApiError(404, "Project not found");
  }
  res.json({ success: true });
}
