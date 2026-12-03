import { Router } from "express";
import rateLimit from "express-rate-limit";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { contactSchema } from "../validators/contact.validator.js";
import { submitContact, listMessages, markRead } from "../controllers/contact.controller.js";

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many contact submissions. Please try again later." },
});

const router = Router();

router.post("/", contactLimiter, validate(contactSchema), submitContact);
router.get("/", requireAuth, listMessages);
router.patch("/:id", requireAuth, markRead);

export default router;