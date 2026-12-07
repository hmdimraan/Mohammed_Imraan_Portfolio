import type { NextRequest } from "next/server";
import { type AssistantContext } from "@/lib/byteAssistant";
import { generateByteResponse } from "@/lib/byteRag";

const MAX_BODY_BYTES = 12 * 1024;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 24;

const ipRequestTimestamps = new Map<string, number[]>();

interface ByteRequestBody {
  question?: unknown;
  context?: unknown;
  history?: unknown;
}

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
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const existing = (ipRequestTimestamps.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestTimestamps.set(ip, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  ipRequestTimestamps.set(ip, existing);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeContext(rawContext: unknown): AssistantContext {
  if (!rawContext || typeof rawContext !== "object" || Array.isArray(rawContext)) {
    return {};
  }
  const obj = rawContext as { lastTopicId?: unknown; lastProjectId?: unknown };
  return {
    lastTopicId: typeof obj.lastTopicId === "string" ? obj.lastTopicId.slice(0, 64) : null,
    lastProjectId: typeof obj.lastProjectId === "string" ? obj.lastProjectId.slice(0, 64) : null,
  };
}

/**
 * Server-side Hybrid RAG endpoint for Byte Portfolio Assistant.
 * Validates payloads, rate-limits requests, retrieves verified portfolio facts,
 * optionally calls a configured OpenAI-compatible provider using server-only secrets,
 * and falls back gracefully to deterministic retrieval.
 */
export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return Response.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const parsedLength = Number(contentLength);
    if (!Number.isNaN(parsedLength) && parsedLength > MAX_BODY_BYTES) {
      return Response.json(
        { ok: false, error: "Request payload exceeds maximum size." },
        { status: 413 },
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json({ ok: false, error: "Unable to read request body." }, { status: 400 });
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return Response.json(
      { ok: false, error: "Request payload exceeds maximum size." },
      { status: 413 },
    );
  }

  let body: ByteRequestBody;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json({ ok: false, error: "Invalid JSON request body." }, { status: 400 });
    }
    body = parsed as ByteRequestBody;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim().slice(0, 400) : "";
  if (!question) {
    return Response.json({ ok: false, error: "Question is required." }, { status: 400 });
  }

  const rate = checkRateLimit(getClientIp(request));
  if (!rate.allowed) {
    return Response.json(
      {
        ok: false,
        error: "Too many questions submitted recently. Please wait briefly and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  const reply = await generateByteResponse({
    question,
    context: sanitizeContext(body.context),
    history: body.history,
    env: process.env,
  });

  return Response.json(reply, { status: 200 });
}
