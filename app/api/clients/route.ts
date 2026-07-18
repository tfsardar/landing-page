import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/resend";
import { HEALTH_GOALS } from "@/lib/constants";

const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(120, "That name looks too long"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "That phone number looks too long"),
  age: z.preprocess(
    (val) => (val === "" || val === undefined || val === null ? undefined : Number(val)),
    z.number().int().min(1).max(120).optional()
  ),
  healthGoal: z.enum(HEALTH_GOALS, {
    message: "Select a health goal",
  }),
  // The form field is called "medicalConditions" — keep the API's public
  // field name in sync with what ContactForm.tsx actually sends.
  medicalConditions: z.string().trim().max(500).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

// Where inquiry notification emails are sent. Set this to Hamail's real inbox.
const NOTIFY_EMAIL = process.env.CONTACT_NOTIFY_EMAIL ?? "connect@example.com";

// Resend requires the "from" address to be on a domain you've verified with
// them. Until a custom domain is verified, onboarding@resend.dev works for
// testing but can only deliver to the account owner's own email.
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildEmailHtml(data: z.infer<typeof inquirySchema>) {
  const rows: Array<[string, string]> = [
    ["Full name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Age", data.age ? String(data.age) : "—"],
    ["Health goal", data.healthGoal],
    ["Medical conditions", data.medicalConditions || "—"],
    ["Message", data.message || "—"],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;color:#6E7873;font-family:monospace;font-size:12px;text-transform:uppercase;vertical-align:top;white-space:nowrap;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;color:#101418;font-size:14px;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:sans-serif;max-width:520px;margin:0 auto;">
      <h2 style="font-size:18px;margin-bottom:16px;">New consultation request</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #E7E0D4;">
        ${rowsHtml}
      </table>
    </div>
  `;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { _form: ["Invalid request body."] } },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 }
    );
  }

  let inquiryId: string | undefined;

  try {
    const inquiry = await prisma.clientInquiry.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        age: parsed.data.age,
        healthGoal: parsed.data.healthGoal,
        // parsed.data.medicalConditions (form field) maps to the
        // medicalClaims column in the database.
        medicalClaims: parsed.data.medicalConditions || undefined,
        message: parsed.data.message || undefined,
      },
    });
    inquiryId = inquiry.id;
  } catch (error) {
    console.error("Failed to save client inquiry:", error);
    return NextResponse.json(
      { ok: false, errors: { _form: ["Something went wrong on our end. Please try again."] } },
      { status: 500 }
    );
  }

  // Email notification is best-effort: the inquiry is already saved above,
  // so a failed email should not fail the whole request for the client.
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      replyTo: parsed.data.email,
      subject: `New consultation request from ${parsed.data.fullName}`,
      html: buildEmailHtml(parsed.data),
    });
  } catch (error) {
    console.error("Failed to send inquiry notification email:", error);
  }

  return NextResponse.json({ ok: true, id: inquiryId }, { status: 201 });
}