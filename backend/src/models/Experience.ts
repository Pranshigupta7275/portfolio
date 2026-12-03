import mongoose, { Schema, Model, HydratedDocument } from "mongoose";

export interface IExperience {
  role: string;
  company: string;
  startDate: Date;
  endDate?: Date | null;
  description: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ExperienceDocument = HydratedDocument<IExperience>;
export type ExperienceModel = Model<IExperience>;

const experienceSchema = new Schema<IExperience, ExperienceModel>(
  {
    role: { type: String, required: true, trim: true, minlength: 1, maxlength: 100 },
    company: { type: String, required: true, trim: true, minlength: 1, maxlength: 100 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// A current role has no endDate. A past role must end on or after it started.
// The validator blocks bad HTTP input. This hook also protects seed scripts and
// direct database writes. invalidate() makes Mongoose raise a ValidationError,
// which errorHandler maps to 422.
experienceSchema.pre("validate", function () {
  if (this.endDate && this.startDate && this.endDate < this.startDate) {
    this.invalidate("endDate", "End date must be on or after start date");
  }
});

const Experience = mongoose.model<IExperience, ExperienceModel>("Experience", experienceSchema);
export default Experience;
