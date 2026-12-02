import * as yup from "yup";

function isOptionalHttpUrl(value: string | undefined): boolean {
  if (value === undefined || value === null || value === "") return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const urlField = yup
  .string()
  .trim()
  .test("http-url", "Must be a valid http or https URL", isOptionalHttpUrl);

// Shared rules. No defaults here, so the update schema never resets a field.
const fields = {
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .max(120, "Title must be at most 120 characters"),
  description: yup
    .string()
    .trim()
    .required("Description is required")
    .max(2000, "Description must be at most 2000 characters"),
  techStack: yup
    .array()
    .of(
      yup
        .string()
        .defined("Tech stack items cannot be empty")
        .trim()
        .min(1, "Tech stack items cannot be empty")
        .max(40, "Each tech stack item must be at most 40 characters")
    )
    .max(20, "Tech stack cannot exceed 20 items"),
  repoUrl: urlField,
  liveUrl: urlField,
  imageUrl: urlField,
  featured: yup.boolean(),
  order: yup.number().integer("Order must be a whole number"),
};

// Create: title and description are required. Optional fields get defaults.
export const createProjectSchema = yup.object({
  ...fields,
  techStack: fields.techStack.default([]),
  repoUrl: fields.repoUrl.default(""),
  liveUrl: fields.liveUrl.default(""),
  imageUrl: fields.imageUrl.default(""),
  featured: fields.featured.default(false),
  order: fields.order.default(0),
});

// Update: every field optional, and no defaults.
export const updateProjectSchema = yup.object(fields).partial();

export type CreateProjectInput = yup.InferType<typeof createProjectSchema>;
export type UpdateProjectInput = yup.InferType<typeof updateProjectSchema>;
