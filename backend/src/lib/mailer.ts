import { Resend } from "resend";
import { env } from "../config/env.js";

let resend: Resend | null = null;
if (env.RESEND_API_KEY) {
  resend = new Resend(env.RESEND_API_KEY);
}

export async function sendContactEmail(message: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  if (!resend || !env.CONTACT_TO_EMAIL) {
    console.warn("Resend not configured (RESEND_API_KEY or CONTACT_TO_EMAIL missing). Skipping email send.");
    return;
  }

  await resend.emails.send({
    from: "Contact Form <onboarding@resend.dev>",
    to: env.CONTACT_TO_EMAIL,
    subject: `New contact message from ${message.name}`,
    text: `Name: ${message.name}\nEmail: ${message.email}\n\nMessage:\n${message.message}`,
  });
}