import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createProjectSchema, updateProjectSchema } from "../validators/project.validator.js";
import {
  listProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

const router = Router();

// Public reads. /:slug goes last so it cannot catch the other GET paths.
router.get("/", listProjects);
router.get("/:slug", getProjectBySlug);

// Admin writes. requireAuth runs first, then validation, then the handler.
router.post("/", requireAuth, validate(createProjectSchema), createProject);
router.patch("/:id", requireAuth, validate(updateProjectSchema), updateProject);
router.delete("/:id", requireAuth, deleteProject);

export default router;
