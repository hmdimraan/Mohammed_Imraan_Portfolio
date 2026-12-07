import type { NextRequest } from "next/server";
import { BYTE_KNOWLEDGE_BASE } from "@/data/byteKnowledgeBase";
import { answerRecruiterQuestion, type AssistantContext } from "@/lib/byteAssistant";

interface ByteRequestBody {
  question?: unknown;
  context?: AssistantContext;
}

/**
 * Optional provider-independent server endpoint for Byte Recruiter Assistant.
 * Grounds answers strictly in the central verified knowledge base first, and supports
 * optional server-side LLM refinement only if BYTE_LLM_API_KEY (+ optional endpoint/model)
 * is configured on the server — never requiring a paid key or exposing secrets to the browser.
 */
export async function POST(request: NextRequest) {
  let body: ByteRequestBody;
  try {
    body = (await request.json()) as ByteRequestBody;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim().slice(0, 400) : "";
  if (!question) {
    return Response.json({ ok: false, error: "Question is required." }, { status: 400 });
  }

  const retrievalReply = answerRecruiterQuestion(question, body.context ?? {});

  const apiKey = process.env.BYTE_LLM_API_KEY?.trim();
  const baseUrl = process.env.BYTE_LLM_BASE_URL?.trim() || "https://api.openai.com/v1/chat/completions";
  const model = process.env.BYTE_LLM_MODEL?.trim() || "gpt-4o-mini";

  if (!apiKey || retrievalReply.isUnknown) {
    return Response.json(
      {
        ok: true,
        mode: "retrieval",
        ...retrievalReply,
      },
      { status: 200 },
    );
  }

  const retrievedContext = BYTE_KNOWLEDGE_BASE.filter((r) =>
    retrievalReply.sourceTopicIds.includes(r.id),
  )
    .map((r) => `Topic: ${r.topic}\nAnswer: ${r.answer}\nHighlights: ${r.highlights.join(" | ")}`)
    .join("\n\n");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const llmRes = await fetch(baseUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 220,
        messages: [
          {
            role: "system",
            content:
              "You are Byte, Mohammed Imraan H's Recruiter Assistant. Answer concisely using ONLY the verified portfolio facts below. Never invent skills, metrics, employers, or dates. If a detail is absent, say you do not have verified information for that detail.",
          },
          {
            role: "user",
            content: `Verified Facts:\n${retrievedContext}\n\nRecruiter Question: ${question}`,
          },
        ],
      }),
    });

    if (!llmRes.ok) {
      return Response.json({ ok: true, mode: "retrieval", ...retrievalReply }, { status: 200 });
    }

    const llmJson = (await llmRes.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const synthesized = llmJson.choices?.[0]?.message?.content?.trim();

    if (!synthesized) {
      return Response.json({ ok: true, mode: "retrieval", ...retrievalReply }, { status: 200 });
    }

    return Response.json(
      {
        ok: true,
        mode: "llm",
        ...retrievalReply,
        answer: synthesized,
      },
      { status: 200 },
    );
  } catch {
    return Response.json({ ok: true, mode: "retrieval", ...retrievalReply }, { status: 200 });
  } finally {
    clearTimeout(timeout);
  }
}
