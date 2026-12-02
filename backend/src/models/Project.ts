import mongoose, { Schema, Model, HydratedDocument } from "mongoose";

export interface IProject {
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ProjectDocument = HydratedDocument<IProject>;
export type ProjectModel = Model<IProject>;

// Empty is allowed (the field is optional). Otherwise it must be an http or https URL.
function isValidUrl(value: string | undefined): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const projectSchema = new Schema<IProject, ProjectModel>(
  {
    title: { type: String, required: true, trim: true, minlength: 1, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true, minlength: 1, maxlength: 2000 },
    techStack: {
      type: [String],
      default: [],
      validate: {
        validator: (arr: string[]) => arr.length <= 20 && arr.every((s) => s.length <= 40),
        message: "techStack max 20 items, each max 40 chars",
      },
    },
    repoUrl: {
      type: String,
      trim: true,
      default: "",
      validate: { validator: isValidUrl, message: "repoUrl must be http/https" },
    },
    liveUrl: {
      type: String,
      trim: true,
      default: "",
      validate: { validator: isValidUrl, message: "liveUrl must be http/https" },
    },
    imageUrl: {
      type: String,
      trim: true,
      default: "",
      validate: { validator: isValidUrl, message: "imageUrl must be http/https" },
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Generate the slug before validation, so the uniqueness check sees the final value.
projectSchema.pre("validate", function () {
  if (this.isModified("title") || this.isNew) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
});

const Project = mongoose.model<IProject, ProjectModel>("Project", projectSchema);
export default Project;