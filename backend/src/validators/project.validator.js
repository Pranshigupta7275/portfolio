import * as yup from "yup";

// Empty or missing is allowed (the field is optional).
// Otherwise the value must parse as a URL with the http: or https: protocol.
const isOptionalHttpUrl = (value) => {
  if (value === undefined || value === null || value === "") return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const urlField = yup
  .string()
  .trim()
  .test("http-url", "Must be a valid http or https URL", isOptionalHttpUrl);

// Shared field rules. No defaults here, so update can use them safely.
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

// Create: title and description are required; optional fields get defaults.
export const createProjectSchema = yup.object({
  ...fields,
  techStack: fields.techStack.default([]),
  repoUrl: fields.repoUrl.default(""),
  liveUrl: fields.liveUrl.default(""),
  imageUrl: fields.imageUrl.default(""),
  featured: fields.featured.default(false),
  order: fields.order.default(0),
});

// Update: every field optional, and no defaults, so missing fields stay unchanged.
export const updateProjectSchema = yup.object(fields).partial();