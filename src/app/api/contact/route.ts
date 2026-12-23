import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { firmConfig } from "@/config/firm";

interface ContactPayload {
  fullName?: unknown;
  companyName?: unknown;
  businessEmail?: unknown;
  companyWebsite?: unknown;
  country?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  acknowledgment?: unknown;
  honeypot?: unknown;
  formLoadedAt?: unknown;
}

// Sliding-window in-memory rate limiter (5 requests per 15 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const existing = rateLimitStore.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateLimitStore.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return { allowed: true };
}

function sanitizeLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function sanitizeMessage(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Too many inquiries were submitted from this network. Please wait a few minutes or email the firm directly.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSec ?? 900),
        },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Spam protection: honeypot check
  if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
    return NextResponse.json(
      { success: false, message: "Submission rejected." },
      { status: 400 }
    );
  }

  // Spam protection: reject instant bot submissions (< 1.5s from form mount)
  if (typeof body.formLoadedAt === "number") {
    const elapsed = Date.now() - body.formLoadedAt;
    if (elapsed >= 0 && elapsed < 1500) {
      return NextResponse.json(
        {
          success: false,
          message: "Please take a moment to review your inquiry before submitting.",
        },
        { status: 400 }
      );
    }
  }

  const errors: Record<string, string> = {};

  const fullName =
    typeof body.fullName === "string" ? sanitizeLine(body.fullName, 120) : "";
  const companyName =
    typeof body.companyName === "string"
      ? sanitizeLine(body.companyName, 160)
      : "";
  const businessEmail =
    typeof body.businessEmail === "string"
      ? sanitizeLine(body.businessEmail, 180)
      : "";
  const companyWebsiteRaw =
    typeof body.companyWebsite === "string"
      ? sanitizeLine(body.companyWebsite, 240)
      : "";
  const country =
    typeof body.country === "string" ? sanitizeLine(body.country, 100) : "";
  const inquiryType =
    typeof body.inquiryType === "string" ? body.inquiryType.trim() : "";
  const message =
    typeof body.message === "string" ? sanitizeMessage(body.message, 4000) : "";
  const acknowledgment = body.acknowledgment === true;

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (companyName.length < 1) {
    errors.companyName = "Please enter your company or organization name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
    errors.businessEmail = "Please enter a valid business email address.";
  }

  let companyWebsite = "";
  if (companyWebsiteRaw.length > 0) {
    const normalized = /^https?:\/\//i.test(companyWebsiteRaw)
      ? companyWebsiteRaw
      : `https://${companyWebsiteRaw}`;
    try {
      const parsed = new URL(normalized);
      if (
        (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
        !parsed.hostname.includes(".")
      ) {
        errors.companyWebsite = "Please enter a valid website URL.";
      } else {
        companyWebsite = parsed.toString();
      }
    } catch {
      errors.companyWebsite = "Please enter a valid website URL.";
    }
  }

  if (country.length < 2) {
    errors.country = "Please enter your country.";
  }

  const allowedTypes: readonly string[] = firmConfig.contact.inquiryTypes;
  if (!allowedTypes.includes(inquiryType)) {
    errors.inquiryType = "Please select a valid inquiry type.";
  }

  if (message.length < 15) {
    errors.message =
      "Please provide at least 15 characters describing your inquiry.";
  }

  if (!acknowledgment) {
    errors.acknowledgment =
      "You must acknowledge the non-representation notice before submitting.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  // Deliver exclusively to the firm's confirmed, authorized email address
  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || firmConfig.contact.email;

  const subject = `[Website Inquiry] ${inquiryType} — ${companyName}`;
  const plainTextBody = [
    `New Website Inquiry — ${firmConfig.legalEntity}`,
    `============================================================`,
    `Full Name:        ${fullName}`,
    `Company Name:     ${companyName}`,
    `Business Email:   ${businessEmail}`,
    `Company Website:  ${companyWebsite || "Not provided"}`,
    `Country:          ${country}`,
    `Type of Inquiry:  ${inquiryType}`,
    `Acknowledgment:   Confirmed (no attorney-client relationship established)`,
    `------------------------------------------------------------`,
    `Message:`,
    message,
    `============================================================`,
  ].join("\n");

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true";
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpFrom =
    process.env.SMTP_FROM?.trim() ||
    `${firmConfig.brandName} IP Law Website <${recipientEmail}>`;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom =
    process.env.RESEND_FROM?.trim() ||
    `${firmConfig.brandName} IP Law Website <${recipientEmail}>`;

  try {
    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: smtpFrom,
        to: recipientEmail,
        replyTo: `${fullName} <${businessEmail}>`,
        subject,
        text: plainTextBody,
      });

      return NextResponse.json({
        success: true,
        message: `Thank you. Your inquiry has been sent to ${firmConfig.legalEntity}.`,
      });
    }

    if (resendApiKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipientEmail],
          reply_to: businessEmail,
          subject,
          text: plainTextBody,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            success: false,
            message: `We were unable to transmit your inquiry at this moment. Please email ${firmConfig.contact.email} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Thank you. Your inquiry has been sent to ${firmConfig.legalEntity}.`,
      });
    }

    // Do NOT simulate successful delivery when email integration is unavailable
    return NextResponse.json(
      {
        success: false,
        message: `Automated email delivery is not yet configured in this preview environment. Please send your inquiry directly to ${firmConfig.contact.email}.`,
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: `An unexpected error occurred while transmitting your inquiry. Please email ${firmConfig.contact.email} directly.`,
      },
      { status: 500 }
    );
  }
}
