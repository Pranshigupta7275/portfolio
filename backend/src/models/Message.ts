import mongoose, { Schema, Model, HydratedDocument } from "mongoose";

export interface IMessage {
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type MessageDocument = HydratedDocument<IMessage>;
export type MessageModel = Model<IMessage>;

const messageSchema = new Schema<IMessage, MessageModel>(
  {
    name: { type: String, required: true, trim: true, minlength: 1, maxlength: 80 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Message = mongoose.model<IMessage, MessageModel>("Message", messageSchema);
export default Message;