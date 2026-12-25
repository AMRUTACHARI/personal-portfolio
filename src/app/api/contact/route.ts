import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profileConfig } from "@/data/profile";
import { contactSchema } from "@/lib/validations/contact";
import { checkRateLimit, isDuplicateSubmission } from "@/lib/rate-limit";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeSecret(raw?: string) {
  if (!raw) return undefined;
  let val = raw.trim().replace(/^["']|["']$/g, "");
  if (val.startsWith("RESEND_API_KEY=")) {
    val = val.slice("RESEND_API_KEY=".length).trim().replace(/^["']|["']$/g, "");
  }
  return val || undefined;
}

function getContactEnvStatus() {
  const supabaseCheck = getSupabaseAdminClient();
  const resendApiKey = normalizeSecret(process.env.RESEND_API_KEY);
  const envRecipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim().replace(/^["']|["']$/g, "");
  const recipientEmail =
    envRecipient && !envRecipient.includes("example.com") ? envRecipient : profileConfig.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const missingEmailEnv: string[] = [];
  if (!resendApiKey || resendApiKey.includes("your_resend_api_key")) {
    missingEmailEnv.push("RESEND_API_KEY");
  }

  const missingDbEnv = supabaseCheck.configured ? [] : supabaseCheck.missingKeys;
  const emailConfigured = missingEmailEnv.length === 0;

  return {
    supabaseCheck,
    resendApiKey,
    recipientEmail,
    fromEmail,
    missingEnv: missingEmailEnv,
    missingDbEnv,
    emailConfigured,
    dbConfigured: supabaseCheck.configured,
    configured: emailConfigured,
  };
}

export async function GET() {
  const { configured, emailConfigured, dbConfigured, missingEnv, missingDbEnv, recipientEmail } =
    getContactEnvStatus();
  return NextResponse.json(
    { configured, emailConfigured, dbConfigured, missingEnv, missingDbEnv, recipientEmail },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "";
    const clientIp = forwardedFor.split(",")[0]?.trim() || "local-client";

    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Please check your form fields.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Silent reject or explicit 400 for spam honeypot hits
    if (website && website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    if (isDuplicateSubmission(email, subject, message)) {
      return NextResponse.json(
        {
          ok: false,
          error: "This exact message was already submitted recently. Please wait a few minutes.",
        },
        { status: 409 }
      );
    }

    // Verify server-only email delivery configuration honestly (Supabase logging is optional)
    const {
      supabaseCheck,
      resendApiKey,
      recipientEmail,
      fromEmail,
      missingEnv,
      emailConfigured,
      dbConfigured,
    } = getContactEnvStatus();

    if (!emailConfigured || !resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: `Direct web email setup required: add RESEND_API_KEY in .env.local to dispatch emails straight to ${recipientEmail}. You can also use "Open Mail App" below right away.`,
          missingEnv,
          emailConfigured,
          dbConfigured,
        },
        { status: 503 }
      );
    }

    // 1. Optional persistence into Supabase `contact_messages` when configured
    let recordId: string | number | null = null;
    let savedToDatabase = false;

    if (supabaseCheck.configured) {
      const { data: inserted, error: dbError } = await supabaseCheck.client
        .from("contact_messages")
        .insert({
          name,
          email,
          subject,
          message,
          status: "new",
        })
        .select("id")
        .single();

      if (dbError) {
        console.error("Supabase insert warning (email will still be attempted):", dbError);
      } else {
        savedToDatabase = true;
        recordId = inserted?.id ?? null;
      }
    }

    // 2. Send direct email to admin via Resend
    const resend = new Resend(resendApiKey);
    const { data: emailData, error: emailError } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New message from ${name} (${email})\n\nSubject: ${subject}\n\n${message}\n\nRecord ID: ${recordId ?? "direct-email"}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #141819; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e8e5df; border-radius: 16px; background: #faf9f6;">
          <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #f59563; margin: 0 0 8px;">New Portfolio Inquiry</p>
          <h2 style="margin: 0 0 16px; font-size: 20px;">${escapeHtml(subject)}</h2>
          <p style="margin: 0 0 12px;"><strong>From:</strong> ${escapeHtml(name)} (<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>)</p>
          <div style="background: #ffffff; border: 1px solid #e8e5df; border-radius: 12px; padding: 16px; white-space: pre-wrap;">${escapeHtml(message)}</div>
          <p style="font-size: 12px; color: #454747; margin-top: 16px;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>
        </div>
      `,
    });

    if (emailError) {
      console.error("Resend delivery error:", emailError);
      return NextResponse.json(
        {
          ok: false,
          error: `Resend could not deliver email: ${emailError.message || "Check RESEND_API_KEY and verified sender/recipient domain."}`,
          savedToDatabase,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        emailSent: true,
        savedToDatabase,
        id: recordId,
        emailId: emailData?.id ?? null,
        message: savedToDatabase
          ? `Direct email delivered to ${recipientEmail} and archived safely.`
          : `Direct email delivered straight to ${recipientEmail}!`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Unexpected /api/contact error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected server error while processing your request." },
      { status: 500 }
    );
  }
}
