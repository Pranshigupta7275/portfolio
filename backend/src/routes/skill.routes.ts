import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createSkillSchema, updateSkillSchema } from "../validators/skill.validator.js";
import { listSkills, createSkill, updateSkill, deleteSkill } from "../controllers/skill.controller.js";

const router = Router();

// Public read.
router.get("/", listSkills);

// Admin writes. requireAuth runs first, then validation, then the handler.
router.post("/", requireAuth, validate(createSkillSchema), createSkill);
router.patch("/:id", requireAuth, validate(updateSkillSchema), updateSkill);
router.delete("/:id", requireAuth, deleteSkill);

export default router;