import * as yup from "yup";

// Shared rules. No defaults here, so the update schema never resets a field.
// An empty string for endDate means "current role", so we store null.
const fields = {
  role: yup
    .string()
    .trim()
    .required("Role is required")
    .min(1, "Role is required")
    .max(100, "Role must be at most 100 characters"),
  company: yup
    .string()
    .trim()
    .required("Company is required")
    .min(1, "Company is required")
    .max(100, "Company must be at most 100 characters"),
  startDate: yup.date().required("Start date is required"),
  endDate: yup
    .date()
    .transform((value, original) => (original === "" ? null : value))
    .nullable()
    .test(
      "endDate-after-start",
      "End date must be on or after start date",
      function (value) {
        // On a PATCH either date may be missing; nothing to compare then.
        const start = (this.parent as { startDate?: Date | null }).startDate;
        if (!value || !start) return true;
        return new Date(value).getTime() >= new Date(start).getTime();
      }
    ),
  description: yup.string().trim().max(2000, "Description must be at most 2000 characters"),
  order: yup.number().integer("Order must be a whole number"),
};

// Create: role, company, and startDate are required. Optional fields get defaults.
export const createExperienceSchema = yup.object({
  ...fields,
  description: fields.description.default(""),
  order: fields.order.default(0),
});

// Update: every field optional, and no defaults.
export const updateExperienceSchema = yup.object(fields).partial();

export type CreateExperienceInput = yup.InferType<typeof createExperienceSchema>;
export type UpdateExperienceInput = yup.InferType<typeof updateExperienceSchema>;
