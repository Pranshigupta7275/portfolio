import mongoose, { Schema, Model, HydratedDocument } from "mongoose";

export interface IProfile {
  name: string;
  headline: string;
  bio: string;
  photoUrl: string;
  location: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ProfileDocument = HydratedDocument<IProfile>;
export type ProfileModel = Model<IProfile>;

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

const profileSchema = new Schema<IProfile, ProfileModel>(
  {
    name: { type: String, required: true, trim: true, minlength: 1, maxlength: 80 },
    headline: { type: String, required: true, trim: true, minlength: 1, maxlength: 120 },
    bio: { type: String, required: true, trim: true, minlength: 1, maxlength: 2000 },
    photoUrl: {
      type: String,
      trim: true,
      default: "",
      validate: { validator: isValidUrl, message: "photoUrl must be http/https" },
    },
    location: { type: String, trim: true, default: "", maxlength: 80 },
  },
  { timestamps: true }
);

const Profile = mongoose.model<IProfile, ProfileModel>("Profile", profileSchema);
export default Profile;
