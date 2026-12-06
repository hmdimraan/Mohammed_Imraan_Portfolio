import crypto from "node:crypto";
import type { NextRequest } from "next/server";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000;
const RESEND_TIMEOUT_MS = 10 * 1000;

const DEFAULT_TO_EMAIL = "h.md.imraan309@gmail.com";
const EMAIL_REGEX =
  /^[^\s@<>()[\]\\,;:"\r\n]+@[^\s@<>()[\]\\,;:"\r\n]+\.[^\s@<>()[\]\\,;:"\r\n]{2,}$/;

/**
 * In-memory sliding-window rate limiter keyed by client IP, plus recent submission deduplication.
 * Note: For multi-instance serverless scaling on Vercel, pair or replace these
 * maps with a shared store such as Upstash Redis / Vercel KV.
 */
const ipRequestTimestamps = new Map<string, number[]>();
const recentSubmissionHashes = new Map<string, number>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const existing = ipRequestTimestamps.get(ip) ?? [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestTimestamps.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipRequestTimestamps.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function getSubmissionSignature(ip: string, email: string, subject: string, message: string): string {
  return crypto
    .createHash("sha256")
    .update(`${ip}|${email.toLowerCase()}|${subject}|${message}`)
    .digest("hex");
}

function isDuplicateSubmission(signature: string): boolean {
  const now = Date.now();
  for (const [key, expiresAt] of recentSubmissionHashes.entries()) {
    if (expiresAt <= now) {
      recentSubmissionHashes.delete(key);
    }
  }
  const expiresAt = recentSubmissionHashes.get(signature);
  return typeof expiresAt === "number" && expiresAt > now;
}

function markSubmissionDelivered(signature: string): void {
  recentSubmissionHashes.set(signature, Date.now() + DUPLICATE_WINDOW_MS);
}

function containsHeaderInjection(value: string): boolean {
  return /[\r\n\0]/.test(value);
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

function sanitizeMessage(value: string): string {
  return value.replace(/\0/g, "").replace(/\r\n?/g, "\n").trim();
}

function isValidSenderHeader(fromValue: string): boolean {
  if (!fromValue || containsHeaderInjection(fromValue)) return false;
  if (EMAIL_REGEX.test(fromValue)) return true;
  const angleMatch = fromValue.match(/^[^<>"]{1,80}<([^<>]+)>$/);
  return Boolean(angleMatch && EMAIL_REGEX.test(angleMatch[1].trim()));
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatReadableTimestamp(isoTimestamp: string): string {
  try {
    const date = new Date(isoTimestamp);
    const istFormatted = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    }).format(date);
    return `${istFormatted} IST (${isoTimestamp})`;
  } catch {
    return isoTimestamp;
  }
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyUrl?: unknown;
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return Response.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const parsedLength = Number(contentLengthHeader);
    if (!Number.isNaN(parsedLength) && parsedLength > MAX_BODY_BYTES) {
      return Response.json(
        { ok: false, error: "Request payload is too large." },
        { status: 413 },
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json(
      { ok: false, error: "Unable to read request body." },
      { status: 400 },
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Request payload exceeds size limit." },
      { status: 413 },
    );
  }

  let payload: ContactPayload;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json(
        { ok: false, error: "Malformed JSON request object." },
        { status: 400 },
      );
    }
    payload = parsed as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Malformed JSON payload." },
      { status: 400 },
    );
  }

  // Honeypot spam trap
  if (typeof payload.companyUrl === "string" && payload.companyUrl.trim().length > 0) {
    return Response.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 },
    );
  }

  // Rate limit check
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return Response.json(
      {
        ok: false,
        error: "Too many messages submitted recently. Please wait before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  // Validate and sanitize fields strictly
  const fieldErrors: Record<string, string> = {};

  const rawName = typeof payload.name === "string" ? payload.name.trim() : "";
  const rawEmail = typeof payload.email === "string" ? payload.email.trim() : "";
  const rawSubject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const rawMessage = typeof payload.message === "string" ? sanitizeMessage(payload.message) : "";

  const cleanName = sanitizeSingleLine(rawName);
  const cleanSubject = sanitizeSingleLine(rawSubject);

  if (
    !rawName ||
    containsHeaderInjection(rawName) ||
    cleanName.length < 2 ||
    cleanName.length > 100
  ) {
    fieldErrors.name = "Please enter a valid name (2–100 characters).";
  }

  if (
    !rawEmail ||
    rawEmail.length > 254 ||
    containsHeaderInjection(rawEmail) ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (
    !rawSubject ||
    containsHeaderInjection(rawSubject) ||
    cleanSubject.length < 3 ||
    cleanSubject.length > 150
  ) {
    fieldErrors.subject = "Please enter a subject (3–150 single-line characters).";
  }

  if (
    !rawMessage ||
    rawMessage.length < 10 ||
    rawMessage.length > 4000 ||
    /\0/.test(typeof payload.message === "string" ? payload.message : "")
  ) {
    fieldErrors.message = "Please enter a message (10–4000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const signature = getSubmissionSignature(clientIp, rawEmail, cleanSubject, rawMessage);
  if (isDuplicateSubmission(signature)) {
    return Response.json(
      {
        ok: false,
        error: "This message was already submitted moments ago. Please wait a minute before sending again.",
      },
      { status: 409 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  const missingVars = [
    !resendApiKey ? "RESEND_API_KEY" : null,
    !fromEmail ? "CONTACT_FROM_EMAIL" : null,
  ].filter((v): v is string => v !== null);

  if (missingVars.length > 0) {
    return Response.json(
      {
        ok: false,
        error: `Email delivery is not configured on the server yet (missing ${missingVars.join(" and ")}).`,
        missingEnv: missingVars,
      },
      { status: 503 },
    );
  }

  if (!isValidSenderHeader(fromEmail!) || !EMAIL_REGEX.test(toEmail) || containsHeaderInjection(toEmail)) {
    return Response.json(
      {
        ok: false,
        error: "Server email sender/recipient configuration is invalid.",
      },
      { status: 500 },
    );
  }

  const submittedIso = new Date().toISOString();
  const formattedTimestamp = formatReadableTimestamp(submittedIso);
  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(rawEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeTimestamp = escapeHtml(formattedTimestamp);
  const safeMessageHtml = escapeHtml(rawMessage).replaceAll("\n", "<br />");

  const textBody = [
    "New Portfolio Inquiry",
    "---------------------",
    `Name: ${cleanName}`,
    `Email: ${rawEmail}`,
    `Subject: ${cleanSubject}`,
    `Submitted At: ${formattedTimestamp}`,
    "",
    "Message:",
    rawMessage,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181b; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 10px;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #ea580c; margin: 0 0 8px;">Portfolio Inquiry</p>
      <h2 style="margin: 0 0 16px; font-size: 20px; color: #09090b;">${safeSubject}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; color: #71717a; width: 104px;"><strong>From</strong></td>
          <td style="padding: 6px 0; color: #09090b;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #71717a;"><strong>Email</strong></td>
          <td style="padding: 6px 0; color: #09090b;"><a href="mailto:${safeEmail}" style="color: #ea580c; text-decoration: none;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #71717a;"><strong>Submitted</strong></td>
          <td style="padding: 6px 0; color: #52525b;">${safeTimestamp}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #fafafa; border-left: 3px solid #f97316; border-radius: 6px; font-size: 14px; line-height: 1.6; color: #18181b;">
        ${safeMessageHtml}
      </div>
    </div>
  `.trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: rawEmail,
        subject: `[Portfolio] ${cleanSubject}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      const errDetail = await resendResponse.text().catch(() => "");
      console.error("[/api/contact] Resend rejected request:", resendResponse.status, errDetail);
      return Response.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try again shortly or reach out via phone or LinkedIn.",
        },
        { status: 502 },
      );
    }

    const resendJson = (await resendResponse.json().catch(() => ({}))) as { id?: string };
    if (!resendJson.id) {
      console.error("[/api/contact] Resend response missing message id.");
      return Response.json(
        {
          ok: false,
          error:
            "Email delivery could not be confirmed by the mail provider. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    markSubmissionDelivered(signature);

    return Response.json(
      {
        ok: true,
        id: resendJson.id,
        message: "Message sent successfully. Thank you for reaching out.",
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("[/api/contact] Email dispatch failed:", err instanceof Error ? err.message : err);
    return Response.json(
      {
        ok: false,
        error:
          "Network error while sending message. Please try again or reach out directly via phone or LinkedIn.",
      },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
