import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import {
  createExperienceSchema,
  updateExperienceSchema,
} from "../validators/experience.validator.js";
import {
  listExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experience.controller.js";

const router = Router();

// Public read.
router.get("/", listExperience);

// Admin writes. requireAuth runs first, then validation, then the handler.
router.post("/", requireAuth, validate(createExperienceSchema), createExperience);
router.patch("/:id", requireAuth, validate(updateExperienceSchema), updateExperience);
router.delete("/:id", requireAuth, deleteExperience);

export default router;
