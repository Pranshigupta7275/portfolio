import mongoose from "mongoose";

const isValidUrl = (value) => {
  if (!value || value === "") return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 2000,
    },
    techStack: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 20 && arr.every((s) => s.length <= 40);
        },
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
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

projectSchema.pre("validate", function () {
  if (this.isModified("title") || this.isNew) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
});


export default mongoose.model("Project", projectSchema);