import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { updateProfileSchema } from "../validators/profile.validator.js";
import { getProfile, updateProfile } from "../controllers/profile.controller.js";

const router = Router();

// Public read. The profile is a single document, so there is no :id.
router.get("/", getProfile);

// Admin write. requireAuth runs first, then validation, then the handler.
router.put("/", requireAuth, validate(updateProfileSchema), updateProfile);

export default router;
