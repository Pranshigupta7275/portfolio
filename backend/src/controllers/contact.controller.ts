import type { Request, Response } from "express";
import Message from "../models/Message.js";
import type { IMessage, MessageDocument } from "../models/Message.js";
import { ApiError } from "../utils/ApiError.js";
import { sendContactEmail } from "../lib/mailer.js";
import type { ContactInput } from "../validators/contact.validator.js";

function toResponse(message: MessageDocument): Record<string, unknown> {
  const data: Record<string, unknown> = { ...message.toObject() };
  delete data.__v;
  return data;
}

export async function submitContact(
  req: Request<Record<string, string>, unknown, ContactInput>,
  res: Response
): Promise<void> {
  const message = await Message.create(req.body);

  sendContactEmail({
    name: message.name,
    email: message.email,
    message: message.message,
  })
    .catch((err: unknown) => {
      console.error("Failed to send contact email:", err instanceof Error ? err.message : err);
    });

  res.status(201).json({ success: true, message: "Thanks! I'll get back to you soon." });
}

export async function listMessages(_req: Request, res: Response): Promise<void> {
  const messages = await Message.find()
    .sort({ createdAt: -1 })
    .select("-__v")
    .lean<IMessage[]>();
  res.json({ success: true, data: messages });
}

export async function markRead(req: Request<{ id: string }>, res: Response): Promise<void> {
  const message = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true }).select("-__v");
  if (!message) {
    throw new ApiError(404, "Message not found");
  }
  res.json({ success: true, data: toResponse(message) });
}