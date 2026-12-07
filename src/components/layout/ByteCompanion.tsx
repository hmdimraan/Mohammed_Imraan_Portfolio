"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  MapPin,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { type NavigationShortcut } from "@/data/byteKnowledgeBase";
import { EDUCATION_DATA } from "@/data/education";
import { EXPERIENCE_DATA } from "@/data/experience";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { PROFILE_DATA } from "@/data/profile";
import { answerRecruiterQuestion, type AssistantContext } from "@/lib/byteAssistant";
import type { ByteApiReply, EvidenceSource } from "@/lib/byteRag";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ByteCompanionProps {
  activeId: string;
  onNavigate: (id: string) => void;
  onShortcutNavigate?: (shortcut: NavigationShortcut) => void;
  externalOpenNonce?: number;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  mode?: "llm" | "retrieval";
  highlights?: string[];
  sources?: EvidenceSource[];
  shortcuts?: NavigationShortcut[];
  followUps?: string[];
  isWelcome?: boolean;
  retryQuestion?: string;
}

interface TourStep {
  id: string;
  title: string;
  summary: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: "hero",
    title: "Introduction",
    summary:
      "Mohammed Imraan H — Full-Stack & AI Software Developer (B.Tech CSE, IIIT Tiruchirappalli). Use the primary CTAs here to review projects, download his resume, or connect directly.",
  },
  {
    id: "about",
    title: "About & Engineering Focus",
    summary:
      "Highlights his focus across React/Angular/Next.js frontends, Node.js and ASP.NET Core APIs, AWS serverless pipelines, LLM integrations, and 300+ DSA problems solved.",
  },
  {
    id: "education",
    title: "Education",
    summary: `${EDUCATION_DATA.degree} at ${EDUCATION_DATA.shortName} (${EDUCATION_DATA.period}, CGPA ${EDUCATION_DATA.cgpa}), with core systems coursework in DSA, OOP, DBMS, OS, and Networks.`,
  },
  {
    id: "experience",
    title: "Experience",
    summary: `${EXPERIENCE_DATA[0]?.role ?? "MERN Stack Intern"} at ${EXPERIENCE_DATA[0]?.company ?? "Web Stack Academy"} (${EXPERIENCE_DATA[0]?.period ?? "June 2026 – July 2026"}), building FoodFlow with React, Node.js, MongoDB, and LLM workflows.`,
  },
  {
    id: "projects",
    title: "Featured Projects",
    summary:
      "Four documented engineering builds with architecture case studies: FoodFlow (MERN + LLM), ShopSphere (Angular + ASP.NET Core + Hybrid AI), DatabaseSync (.NET 10 SQL Server -> MariaDB Sync), and Feedback Intelligence (AWS Serverless).",
  },
  {
    id: "github",
    title: "GitHub Repositories",
    summary:
      "Direct showcase of 6 featured repositories alongside all public repositories synced from github.com/hmdimraan.",
  },
  {
    id: "skills",
    title: "Technical Skills",
    summary:
      "Organized into 7 focused domains covering Languages, Frontend, Backend, Databases, AI/LLM & Recommendation Systems, Cloud & Tools, and CS Fundamentals.",
  },
  {
    id: "leadership",
    title: "Leadership",
    summary: `${LEADERSHIP_DATA.role} (${LEADERSHIP_DATA.period}): elected with over 72% of the student vote, representing 750+ students and engaging 600+ across campus initiatives.`,
  },
  {
    id: "achievements",
    title: "Achievements & Certifications",
    summary: `${ACHIEVEMENTS_DATA.leetcode.problemsSolved} LeetCode problems (rating ${ACHIEVEMENTS_DATA.leetcode.contestRating} in ${ACHIEVEMENTS_DATA.leetcode.language}) plus 13 technical certifications across InsiderOne and HackerRank.`,
  },
  {
    id: "contact",
    title: "Contact",
    summary: `Reach out directly via the interactive message form, email (${PROFILE_DATA.email}), phone, or download the latest PDF resume.`,
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  isWelcome: true,
  text: "Hi! I'm Byte, Imraan's portfolio assistant grounded strictly in his verified resume and projects. Ask me anything about DatabaseSync, FoodFlow, ShopSphere, Feedback Intelligence, his internship, skills, education, or achievements.",
};

const SUGGESTED_QUESTIONS: string[] = [
  "Explore his engineering projects",
  "Explain DatabaseSync",
  "What makes him suitable for an SDE role?",
  "Explore his AI and LLM experience",
  "Summarize his internship",
  "What are his strongest technical areas?",
];

/**
 * Unobtrusive Recruiter Assistant & Guided Tour companion ("Byte").
 * Grounded strictly in the centralized verified knowledge base (no fabricated claims).
 */
export function ByteCompanion({
  activeId,
  onNavigate,
  onShortcutNavigate,
  externalOpenNonce,
}: ByteCompanionProps) {
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [context, setContext] = useState<AssistantContext>({});
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const scrollRegionRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const msgCounterRef = useRef<number>(0);

  const nextMessageId = (prefix: "user" | "assistant") => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const isHappyMood =
    activeId === "hero" || activeId === "achievements" || activeId === "contact";
  const isTourActive = tourIndex !== null;
  const activeTourStep = tourIndex !== null ? TOUR_STEPS[tourIndex] : null;

  useEffect(() => {
    if (!externalOpenNonce) return;
    const frame = window.requestAnimationFrame(() => {
      setDismissed(false);
      setTourIndex(null);
      setExpanded(true);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    });
    return () => window.cancelAnimationFrame(frame);
  }, [externalOpenNonce]);

  useEffect(() => {
    if (!expanded && !isTourActive) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTourIndex(null);
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded, isTourActive]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!expanded || isTourActive) return;
    const container = scrollRegionRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping, expanded, isTourActive, reducedMotion]);

  const handleCopyAnswer = async (msg: ChatMessage) => {
    const combined =
      msg.highlights && msg.highlights.length > 0
        ? `${msg.text}\n\n${msg.highlights.map((h) => `- ${h}`).join("\n")}`
        : msg.text;
    try {
      await navigator.clipboard.writeText(combined);
      setCopiedId(msg.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === msg.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const askQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    setTourIndex(null);
    const userMessage: ChatMessage = {
      id: nextMessageId("user"),
      role: "user",
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => !m.isWelcome && !m.retryQuestion)
      .slice(-6)
      .map((m) => ({
        role: m.role,
        content: m.text.slice(0, 500),
      }));

    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setIsTyping(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch("/api/byte", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          question: trimmed,
          context,
          history: historyPayload,
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          const errJson = (await response.json().catch(() => ({}))) as { error?: string };
          const assistantId = nextMessageId("assistant");
          setMessages((prev) => [
            ...prev,
            {
              id: assistantId,
              role: "assistant",
              mode: "retrieval",
              text:
                errJson.error ||
                "Too many requests in a short window. Please wait a moment and retry.",
              retryQuestion: trimmed,
            },
          ]);
          return;
        }
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as ByteApiReply;
      const assistantId = nextMessageId("assistant");
      setContext(data.nextContext ?? context);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          mode: data.mode,
          text: data.answer,
          highlights: data.highlights,
          sources: data.sources,
          shortcuts: data.shortcuts,
          followUps: data.followUps,
          retryQuestion: data.fallbackUsed ? trimmed : undefined,
        },
      ]);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      // Local deterministic fallback if server request fails or times out
      const localReply = answerRecruiterQuestion(trimmed, context, historyPayload);
      const assistantId = nextMessageId("assistant");
      setContext(localReply.nextContext);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          mode: "retrieval",
          text: localReply.answer,
          highlights: localReply.highlights,
          shortcuts: localReply.shortcuts,
          followUps: localReply.followUps,
          retryQuestion: trimmed,
        },
      ]);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void askQuestion(query);
  };

  const handleResetConversation = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsTyping(false);
    setTourIndex(null);
    setContext({});
    setMessages([INITIAL_MESSAGE]);
    setQuery("");
    inputRef.current?.focus();
  };

  const handleShortcutClick = (shortcut: NavigationShortcut) => {
    if (onShortcutNavigate) {
      onShortcutNavigate(shortcut);
    } else {
      onNavigate(shortcut.sectionId);
    }

    if (typeof window !== "undefined") {
      if (shortcut.openCaseStudy || window.innerWidth < 1024) {
        setExpanded(false);
      }
    }
  };

  const startTour = () => {
    setExpanded(true);
    setTourIndex(0);
    onNavigate(TOUR_STEPS[0].id);
  };

  const goToTourStep = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= TOUR_STEPS.length) {
      setTourIndex(null);
      return;
    }
    setTourIndex(nextIdx);
    onNavigate(TOUR_STEPS[nextIdx].id);
  };

  const endTour = () => {
    setTourIndex(null);
  };

  if (dismissed) {
    return (
      <div className="fixed right-3.5 bottom-3.5 z-30 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={() => {
            setDismissed(false);
            setExpanded(false);
          }}
          aria-label="Show Byte Recruiter Assistant"
          className="font-mono inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#25232B] bg-[#0B0A0F]/92 px-3 py-1.5 text-[11px] text-[#A19FA8] backdrop-blur-md transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <Compass className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Ask Byte</span>
        </button>
      </div>
    );
  }

  const latestAssistantId = [...messages].reverse().find((m) => m.role === "assistant")?.id;

  const heroMobileOffset = !expanded && activeId === "hero" ? "bottom-3.5 right-3.5 sm:bottom-4 sm:right-4" : "bottom-4 right-4";

  return (
    <aside
      aria-label="Byte recruiter assistant"
      className={`fixed z-30 flex flex-col items-end gap-2.5 lg:right-5 lg:bottom-5 ${heroMobileOffset}`}
    >
      {/* Expanded Recruiter Assistant / Guided Tour Panel */}
      {expanded ? (
        <div
          id="byte-companion-panel"
          className="flex max-h-[min(78dvh,560px)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-xl border border-[#25232B] bg-[#0B0A0F]/96 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:w-[390px]"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#25232B] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono truncate text-xs font-semibold tracking-wider text-[#F5F0EB] uppercase">
                  Byte · Recruiter Assistant
                </p>
                <p className="truncate font-mono text-[10px] text-[#76747E]">
                  Verified Portfolio &amp; Resume Assistant
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={isTourActive ? endTour : startTour}
                className={`font-ui inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border px-2 py-1 text-[10px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                  isTourActive
                    ? "border-[#8B1E3F] bg-[#8B1E3F]/20 text-[#F5F0EB] hover:bg-[#8B1E3F]/35"
                    : "border-[#F97316]/45 bg-[#F97316]/10 text-[#FDBA74] hover:border-[#F97316]"
                }`}
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{isTourActive ? "End Tour" : "Tour"}</span>
              </button>

              {!isTourActive && messages.length > 1 ? (
                <button
                  type="button"
                  onClick={handleResetConversation}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#25232B] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize Byte assistant"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#25232B] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourIndex(null);
                  setExpanded(false);
                  setDismissed(true);
                }}
                aria-label="Dismiss Byte assistant"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#25232B] text-[#A19FA8] transition-colors hover:border-[#8B1E3F] hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Body */}
          {isTourActive && activeTourStep ? (
            <div className="space-y-3 overflow-y-auto p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[#F97316] uppercase">
                  Step {(tourIndex ?? 0) + 1} of {TOUR_STEPS.length}
                </span>
                <span className="font-mono text-[11px] text-[#A19FA8]">
                  {activeTourStep.title}
                </span>
              </div>

              <div className="h-1 w-full overflow-hidden rounded-full bg-[#1C1A22]">
                <div
                  className="h-full bg-[#F97316] transition-all duration-300"
                  style={{
                    width: `${(((tourIndex ?? 0) + 1) / TOUR_STEPS.length) * 100}%`,
                  }}
                />
              </div>

              <p className="rounded-lg border border-[#25232B] bg-[#060506]/90 p-3 text-xs leading-relaxed text-[#E2DCE4]">
                {activeTourStep.summary}
              </p>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={(tourIndex ?? 0) === 0}
                  onClick={() => goToTourStep((tourIndex ?? 0) - 1)}
                  className="font-ui inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#25232B] bg-[#0D0C11] px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#A19FA8] uppercase transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                {(tourIndex ?? 0) < TOUR_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToTourStep((tourIndex ?? 0) + 1)}
                    className="font-ui inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#F97316] bg-[#F97316] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#060506] uppercase transition-colors hover:bg-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>Next Section</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={endTour}
                    className="font-ui inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#F97316] bg-[#F97316] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#060506] uppercase transition-colors hover:bg-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>Finish Tour</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Scrollable Conversation History */}
              <div
                ref={scrollRegionRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation history with Byte"
                className="flex-1 space-y-3 overflow-y-auto p-4"
              >
                {messages.map((msg) => {
                  if (msg.role === "user") {
                    return (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-xl rounded-tr-sm border border-[#8B1E3F]/55 bg-[#191118] px-3.5 py-2 text-xs leading-relaxed text-[#F5F0EB]">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  const isLatestAssistant = msg.id === latestAssistantId;

                  return (
                    <div key={msg.id} className="space-y-2.5">
                      <div className="rounded-xl rounded-tl-sm border border-[#25232B] bg-[#060506]/95 p-3.5">
                        {!msg.isWelcome ? (
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F97316] uppercase">
                              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>
                                {msg.mode === "llm"
                                  ? "Byte AI · Grounded"
                                  : "Byte · Verified Portfolio Assistant"}
                              </span>
                            </p>

                            <div className="flex items-center gap-1">
                              {msg.retryQuestion ? (
                                <button
                                  type="button"
                                  onClick={() => void askQuestion(msg.retryQuestion!)}
                                  aria-label="Retry question"
                                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#25232B] px-1.5 py-0.5 font-mono text-[10px] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB]"
                                >
                                  <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                                  <span>Retry</span>
                                </button>
                              ) : null}

                              <button
                                type="button"
                                onClick={() => void handleCopyAnswer(msg)}
                                aria-label="Copy answer"
                                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#25232B] px-1.5 py-0.5 font-mono text-[10px] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB]"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="h-2.5 w-2.5 text-[#F97316]" aria-hidden="true" />
                                    <span className="text-[#FDBA74]">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ) : null}

                        <p className="whitespace-pre-line text-xs leading-relaxed text-[#E2DCE4]">
                          {msg.text}
                        </p>

                        {msg.highlights && msg.highlights.length > 0 ? (
                          <ul className="mt-2.5 space-y-1.5 border-t border-[#25232B]/70 pt-2.5">
                            {msg.highlights.slice(0, 3).map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-[11px] leading-relaxed text-[#A19FA8]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {msg.sources && msg.sources.length > 0 ? (
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#25232B]/70 pt-2">
                            <span className="font-mono text-[10px] text-[#76747E]">Sources:</span>
                            {msg.sources.map((src) => (
                              <button
                                key={`${msg.id}-src-${src.id}-${src.label}`}
                                type="button"
                                onClick={() =>
                                  handleShortcutClick({
                                    label: src.label,
                                    sectionId: src.sectionId,
                                    projectId: src.projectId,
                                  })
                                }
                                className="cursor-pointer rounded border border-[#25232B] bg-[#110F16] px-1.5 py-0.5 font-mono text-[10px] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74]"
                              >
                                {src.label}
                              </button>
                            ))}
                          </div>
                        ) : null}

                        {msg.shortcuts && msg.shortcuts.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#25232B]/70 pt-2.5">
                            {msg.shortcuts.map((shortcut) => (
                              <button
                                key={`${msg.id}-${shortcut.label}`}
                                type="button"
                                onClick={() => handleShortcutClick(shortcut)}
                                className="font-ui inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#F97316]/45 bg-[#F97316]/10 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#FDBA74] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                              >
                                <span>{shortcut.label}</span>
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      {/* Follow-up suggestions on latest assistant message */}
                      {isLatestAssistant &&
                      !isTyping &&
                      msg.followUps &&
                      msg.followUps.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5 pl-1">
                          {msg.followUps.map((followUp) => (
                            <button
                              key={`${msg.id}-fu-${followUp}`}
                              type="button"
                              onClick={() => void askQuestion(followUp)}
                              className="cursor-pointer rounded-md border border-[#25232B] bg-[#0D0C11] px-2.5 py-1 text-[11px] text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                            >
                              {followUp}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                {/* Initial Suggested Recruiter Questions */}
                {messages.length === 1 && !isTyping ? (
                  <div className="pt-1">
                    <p className="font-ui mb-2 text-[10px] tracking-[0.2em] text-[#76747E] uppercase">
                      Suggested Recruiter Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void askQuestion(q)}
                          className="cursor-pointer rounded-md border border-[#25232B] bg-[#0D0C11] px-2.5 py-1.5 text-left text-[11px] text-[#E2DCE4] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Typing Indicator */}
                {isTyping ? (
                  <div
                    role="status"
                    aria-label="Byte is preparing a response"
                    className="inline-flex items-center gap-2 rounded-xl rounded-tl-sm border border-[#25232B] bg-[#060506]/95 px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] opacity-90" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] opacity-65" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] opacity-40" />
                    </span>
                    <span className="font-mono text-[11px] text-[#A19FA8]">
                      Checking portfolio...
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="flex shrink-0 items-center gap-2 border-t border-[#25232B] bg-[#08080B]/90 px-3.5 py-3"
              >
                <label htmlFor="byte-guide-input" className="sr-only">
                  Ask Byte about Mohammed Imraan&apos;s resume or portfolio
                </label>
                <input
                  ref={inputRef}
                  id="byte-guide-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about experience, projects, CGPA..."
                  maxLength={300}
                  className="min-w-0 flex-1 rounded-lg border border-[#25232B] bg-[#060506] px-3 py-2 text-xs text-[#F5F0EB] placeholder-[#76747E] transition-colors focus:border-[#F97316] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!query.trim() || isTyping}
                  aria-label="Send question to Byte"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F97316] bg-[#F97316] text-[#060506] transition-colors hover:bg-[#FDBA74] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            </>
          )}
        </div>
      ) : null}

      {/* Compact Mascot Trigger Pill */}
      <div className="flex items-center gap-2">
        {!expanded ? (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide Byte assistant"
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#25232B] bg-[#0B0A0F]/85 text-[#76747E] transition-colors hover:border-[#8B1E3F] hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] lg:inline-flex"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="byte-companion-panel"
          aria-label={expanded ? "Close Byte assistant" : "Open Byte Recruiter Assistant"}
          className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-[#25232B] bg-[#0B0A0F]/92 p-1.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all hover:border-[#F97316]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] lg:pr-3.5 lg:pl-2"
        >
          {/* Miniature Obsidian-Ember Robot ("Byte") */}
          <span
            aria-hidden="true"
            className="byte-float relative grid h-8 w-8 shrink-0 place-items-center"
          >
            <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
              <line x1="20" y1="3" x2="20" y2="8" stroke="#25232B" strokeWidth="2" />
              <circle cx="20" cy="3" r="2.2" fill="#F97316" />
              <rect
                x="6"
                y="8"
                width="28"
                height="23"
                rx="8"
                fill="#141219"
                stroke="#3D3847"
                strokeWidth="1.3"
              />
              <rect x="3.5" y="15" width="2.5" height="8" rx="1.2" fill="#8B1E3F" />
              <rect x="34" y="15" width="2.5" height="8" rx="1.2" fill="#8B1E3F" />
              <rect x="9.5" y="12" width="21" height="14" rx="5" fill="#060506" />
              {isHappyMood ? (
                <>
                  <path
                    d="M13 19.5 Q15.2 16.5 17.5 19.5"
                    stroke="#F97316"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22.5 19.5 Q24.8 16.5 27 19.5"
                    stroke="#F97316"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle className="byte-eye" cx="15.2" cy="18.8" r="2.2" fill="#F97316" />
                  <circle className="byte-eye" cx="24.8" cy="18.8" r="2.2" fill="#F97316" />
                </>
              )}
              <rect x="14" y="33" width="12" height="3.2" rx="1.6" fill="#25232B" />
              <rect x="17" y="33.8" width="6" height="1.6" rx="0.8" fill="#F97316" />
            </svg>
          </span>

          <span className="hidden text-left text-xs font-medium text-[#E2DCE4] lg:block">
            {isTourActive
              ? `Tour · ${(tourIndex ?? 0) + 1}/${TOUR_STEPS.length}`
              : "Ask Byte"}
          </span>
        </button>
      </div>
    </aside>
  );
}
