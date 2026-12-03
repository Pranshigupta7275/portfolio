import * as yup from "yup";

const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

// Shared rules. No defaults here, so the update schema never resets a field.
const fields = {
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .max(60, "Name must be at most 60 characters"),
  category: yup
    .string()
    .trim()
    .required("Category is required")
    .max(40, "Category must be at most 40 characters"),
  level: yup
    .string()
    .oneOf(LEVELS, "Level must be one of Beginner, Intermediate, Advanced, Expert"),
  order: yup.number().integer("Order must be a whole number"),
};

// Create: name and category are required. Optional fields get defaults.
export const createSkillSchema = yup.object({
  ...fields,
  order: fields.order.default(0),
});

// Update: every field optional, and no defaults.
export const updateSkillSchema = yup.object(fields).partial();

export type CreateSkillInput = yup.InferType<typeof createSkillSchema>;
export type UpdateSkillInput = yup.InferType<typeof updateSkillSchema>;