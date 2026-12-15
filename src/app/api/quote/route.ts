import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { companyConfig } from "@/config/company";

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name or company.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  serviceTopic: z.string().trim().min(2, "Please choose an enquiry topic.").max(140),
  location: z.string().trim().min(2, "Please enter your city or site location.").max(120),
  message: z.string().trim().min(10, "Please share a brief description (10+ characters).").max(2000),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();

    if (typeof raw?.website === "string" && raw.website.length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    const parsed = quoteSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid inquiry." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          ok: false,
          requiresConfiguration: true,
          error: `Email delivery key (RESEND_API_KEY) is not configured yet. Reach SN Tech Solutions directly at ${companyConfig.email} or WhatsApp.`,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(resendKey);
    const { error } = await resend.emails.send({
      from: process.env.QUOTE_FROM_EMAIL || "onboarding@resend.dev",
      to: [process.env.QUOTE_TO_EMAIL || companyConfig.email],
      replyTo: data.email,
      subject: `[SN Tech Solutions · ${data.serviceTopic}] ${data.fullName}`,
      text: [
        `New Enquiry — SN Tech Solutions`,
        `Name / Organization: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Topic: ${data.serviceTopic}`,
        `Location: ${data.location}`,
        ``,
        `Message:`,
        data.message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json({ ok: false, error: "Email dispatch failed." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, mode: "resend" }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to process request." }, { status: 500 });
  }
}
