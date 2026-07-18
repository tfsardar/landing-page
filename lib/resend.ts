import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  console.warn(
    "RESEND_API_KEY is not set — inquiry emails will fail to send. Add it to your .env file."
  );
}

export const resend = new Resend(process.env.RESEND_API_KEY);