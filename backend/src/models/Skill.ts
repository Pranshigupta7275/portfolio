import mongoose, { Schema, Model, HydratedDocument } from "mongoose";

export interface ISkill {
  name: string;
  category: string;
  level?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type SkillDocument = HydratedDocument<ISkill>;
export type SkillModel = Model<ISkill>;

const skillSchema = new Schema<ISkill, SkillModel>(
  {
    name: { type: String, required: true, trim: true, minlength: 1, maxlength: 60 },
    category: { type: String, required: true, trim: true, minlength: 1, maxlength: 40 },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// A skill is unique within its category, not globally: "React" can appear under
// both "Frontend" and "Tools". The compound index enforces uniqueness on the pair.
skillSchema.index({ name: 1, category: 1 }, { unique: true });

const Skill = mongoose.model<ISkill, SkillModel>("Skill", skillSchema);
export default Skill;