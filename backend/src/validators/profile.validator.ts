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

// PUT replaces the whole document, so every field is required except photoUrl and location.
export const updateProfileSchema = yup.object({
  name: yup.string().trim().required("Name is required").max(80, "Name must be at most 80 characters"),
  headline: yup.string().trim().required("Headline is required").max(120, "Headline must be at most 120 characters"),
  bio: yup.string().trim().required("Bio is required").max(2000, "Bio must be at most 2000 characters"),
  photoUrl: yup
    .string()
    .trim()
    .test("http-url", "Must be a valid http or https URL", isOptionalHttpUrl)
    .default(""),
  location: yup.string().trim().max(80, "Location must be at most 80 characters").default(""),
});

export type UpdateProfileInput = yup.InferType<typeof updateProfileSchema>;
