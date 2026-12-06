"use client";

import { type FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Minimize2,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { EDUCATION_DATA } from "@/data/education";
import { EXPERIENCE_DATA } from "@/data/experience";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";

interface ByteCompanionProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

interface GuideEntry {
  id: string;
  question: string;
  answer: string;
  detail?: string;
  targetSectionId?: string;
  targetLabel?: string;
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
      "Three production-grade builds with architecture case studies: FoodFlow (MERN + Stripe + 2 LLM workflows), ShopSphere (Angular + ASP.NET Core + Python Hybrid AI), and Feedback Intelligence (AWS Lambda + SQS + DynamoDB).",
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
    summary: `${LEADERSHIP_DATA.role} (${LEADERSHIP_DATA.period}): elected with 72%+ vote margin, representing 750+ students and engaging 600+ across campus initiatives.`,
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

const WELCOME_ENTRY: GuideEntry = {
  id: "welcome",
  question: "Welcome",
  answer:
    "Hi! I'm Byte, an interactive guide built from Mohammed Imraan's portfolio data. Choose a topic below, ask a question, or start a step-by-step tour.",
};

const QUICK_PROMPTS: { id: string; label: string }[] = [
  { id: "projects", label: "Projects & AI work" },
  { id: "stack", label: "Tech stack" },
  { id: "experience", label: "Experience & Leadership" },
  { id: "achievements", label: "LeetCode & Certs" },
  { id: "contact", label: "How to contact" },
];

function buildGuideReply(rawQuery: string): GuideEntry {
  const q = rawQuery.trim().toLowerCase();

  if (q.includes("foodflow") || q.includes("food") || q.includes("mern") || q.includes("stripe")) {
    const foodflow = PROJECTS_DATA.find((p) => p.id === "foodflow");
    return {
      id: `reply-foodflow-${Date.now()}`,
      question: rawQuery,
      answer: `${foodflow?.title ?? "FoodFlow"} (${foodflow?.subtitle ?? "AI Food Ordering App"}) is a MERN stack platform using React.js, Redux Toolkit, Node.js, Express.js, MongoDB, JWT/RBAC, Stripe payments, and Cloudinary.`,
      detail:
        "Integrates two schema-validated LLM workflows (tool use, context memory, structured JSON) for 5-attribute food metadata and review sentiment/topic analysis, evaluated on a 560-review dataset across 8 restaurants.",
      targetSectionId: "projects",
      targetLabel: "View FoodFlow project",
    };
  }

  if (
    q.includes("shopsphere") ||
    q.includes("angular") ||
    q.includes("asp.net") ||
    q.includes(".net") ||
    q.includes("c#") ||
    q.includes("recommend")
  ) {
    const shopsphere = PROJECTS_DATA.find((p) => p.id === "shopsphere");
    return {
      id: `reply-shopsphere-${Date.now()}`,
      question: rawQuery,
      answer: `${shopsphere?.title ?? "ShopSphere"} combines an Angular TypeScript storefront, ASP.NET Core REST APIs with Entity Framework Core and SQL Server, plus a Python/Flask AI microservice.`,
      detail:
        "Blends 4 hybrid signals (content similarity, user behaviour, bought-together, trending) via TF-IDF and embeddings—achieving 85%+ relevance across 30 test cases and a 90+ Lighthouse Performance score.",
      targetSectionId: "projects",
      targetLabel: "View ShopSphere project",
    };
  }

  if (
    q.includes("feedback") ||
    q.includes("aws") ||
    q.includes("lambda") ||
    q.includes("sqs") ||
    q.includes("dynamodb") ||
    q.includes("serverless")
  ) {
    const feedback = PROJECTS_DATA.find((p) => p.id === "feedback-intelligence");
    return {
      id: `reply-feedback-${Date.now()}`,
      question: rawQuery,
      answer: `${feedback?.title ?? "Feedback Intelligence"} is an event-driven AWS serverless pipeline built with API Gateway, Amazon SQS (with DLQ and partial batch-failure reporting), Node.js AWS Lambda, DynamoDB, and CloudWatch via AWS SAM.`,
      detail:
        "Decouples synchronous HTTP ingestion from asynchronous worker LLM sentiment extraction and is verified with 9 passing automated tests.",
      targetSectionId: "projects",
      targetLabel: "View Feedback Intelligence",
    };
  }

  if (q.includes("project") || q.includes("ai") || q.includes("llm") || q.includes("rag") || q.includes("github") || q.includes("repo")) {
    return {
      id: `reply-projects-${Date.now()}`,
      question: rawQuery,
      answer:
        "Mohammed Imraan has built 3 flagship AI-integrated systems: FoodFlow (MERN + Stripe + dual LLM workflows), ShopSphere (Angular + ASP.NET Core + Python 4-signal recommender), and Feedback Intelligence (AWS Lambda + SQS + DynamoDB + LLM).",
      detail:
        "Each flagship project includes a full Architecture Case Study modal, and his open-source code is showcased under GitHub Repositories.",
      targetSectionId: q.includes("github") || q.includes("repo") ? "github" : "projects",
      targetLabel: q.includes("github") || q.includes("repo") ? "Open GitHub Repositories" : "Explore Projects",
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language") || q.includes("database") || q.includes("cloud")) {
    const domainNames = SKILL_GROUPS.map((g) => g.category).join(", ");
    return {
      id: `reply-skills-${Date.now()}`,
      question: rawQuery,
      answer: `His technical stack spans 7 domains: ${domainNames}.`,
      detail:
        "Core daily tools include C++, Java, Python, TypeScript, React, Next.js, Angular, Node.js, ASP.NET Core, Flask, SQL Server, MongoDB, PostgreSQL, DynamoDB, and AWS Serverless.",
      targetSectionId: "skills",
      targetLabel: "View Technical Skills",
    };
  }

  if (q.includes("leader") || q.includes("council") || q.includes("secretary") || q.includes("experience") || q.includes("intern")) {
    const exp = EXPERIENCE_DATA[0];
    return {
      id: `reply-exp-leader-${Date.now()}`,
      question: rawQuery,
      answer: `Experience: ${exp?.role ?? "MERN Stack Intern"} at ${exp?.company ?? "Web Stack Academy"} (${exp?.period ?? "June 2026 – July 2026"}). Leadership: ${LEADERSHIP_DATA.role} (${LEADERSHIP_DATA.period}).`,
      detail:
        "As General Secretary, he was elected with 72%+ of polled votes, represents 750+ students, and has coordinated campus festivals engaging 600+ participants.",
      targetSectionId: q.includes("leader") || q.includes("council") || q.includes("secretary") ? "leadership" : "experience",
      targetLabel: q.includes("leader") || q.includes("council") || q.includes("secretary") ? "View Leadership" : "View Experience",
    };
  }

  if (q.includes("education") || q.includes("college") || q.includes("iiit") || q.includes("cgpa") || q.includes("degree")) {
    return {
      id: `reply-education-${Date.now()}`,
      question: rawQuery,
      answer: `${EDUCATION_DATA.degree} at ${EDUCATION_DATA.institution} (${EDUCATION_DATA.period}), currently holding a CGPA of ${EDUCATION_DATA.cgpa}.`,
      detail: `Core coursework: ${EDUCATION_DATA.coursework.join(", ")}.`,
      targetSectionId: "education",
      targetLabel: "View Education",
    };
  }

  if (q.includes("achieve") || q.includes("leetcode") || q.includes("cert") || q.includes("dsa") || q.includes("rating")) {
    return {
      id: `reply-achievements-${Date.now()}`,
      question: rawQuery,
      answer: `${ACHIEVEMENTS_DATA.leetcode.problemsSolved} algorithmic problems solved on LeetCode with a ${ACHIEVEMENTS_DATA.leetcode.contestRating} contest rating in ${ACHIEVEMENTS_DATA.leetcode.language}, alongside ${ACHIEVEMENTS_DATA.certifications.length} verified certifications.`,
      detail: "Certifications span InsiderOne (4 technical modules) and HackerRank (9 skill credentials).",
      targetSectionId: "achievements",
      targetLabel: "View Achievements & Certs",
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("resume")) {
    return {
      id: `reply-contact-${Date.now()}`,
      question: rawQuery,
      answer: `You can reach ${PROFILE_DATA.name} at ${PROFILE_DATA.email} or +91 ${PROFILE_DATA.phone}, download his PDF resume, or send a direct note using the Contact form.`,
      detail: "Also active on GitHub, LinkedIn, and LeetCode via the Contact section.",
      targetSectionId: "contact",
      targetLabel: "Go to Contact",
    };
  }

  return {
    id: `reply-general-${Date.now()}`,
    question: rawQuery,
    answer:
      "I can answer questions strictly using Mohammed Imraan's verified portfolio details—try asking about FoodFlow, ShopSphere, Feedback Intelligence, his tech stack, IIIT Tiruchirappalli education, internship, leadership, LeetCode, or contact info.",
    detail: "Or start the Guided Tour above to step through all 10 sections cleanly.",
  };
}

/**
 * Unobtrusive interactive Portfolio Guide & Guided Tour companion ("Byte").
 * Powered by verified portfolio data rather than external LLM inference.
 */
export function ByteCompanion({ activeId, onNavigate }: ByteCompanionProps) {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [currentEntry, setCurrentEntry] = useState<GuideEntry>(WELCOME_ENTRY);

  const isHappyMood =
    activeId === "hero" || activeId === "achievements" || activeId === "contact";
  const isTourActive = tourIndex !== null;
  const activeTourStep = tourIndex !== null ? TOUR_STEPS[tourIndex] : null;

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

  const handlePromptClick = (promptId: string, label: string) => {
    setTourIndex(null);
    setCurrentEntry(buildGuideReply(label || promptId));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setTourIndex(null);
    setCurrentEntry(buildGuideReply(trimmed));
    setQuery("");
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
      <div className="fixed right-4 bottom-4 z-30 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={() => {
            setDismissed(false);
            setExpanded(false);
          }}
          aria-label="Show Byte Portfolio Guide"
          className="font-mono inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#25232B] bg-[#0B0A0F]/92 px-3 py-1.5 text-[11px] text-[#A19FA8] backdrop-blur-md transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <Compass className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Guide</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Byte interactive portfolio guide"
      className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5"
    >
      {/* Expanded Portfolio Guide / Guided Tour Panel */}
      {expanded ? (
        <div
          id="byte-companion-panel"
          className="flex max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-[#25232B] bg-[#0B0A0F]/96 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#25232B] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]" aria-hidden="true" />
              <span className="font-mono truncate text-xs font-semibold tracking-wider text-[#F5F0EB] uppercase">
                Portfolio Guide
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={isTourActive ? endTour : startTour}
                className={`font-ui inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border px-2.5 py-1 text-[10px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                  isTourActive
                    ? "border-[#8B1E3F] bg-[#8B1E3F]/20 text-[#F5F0EB] hover:bg-[#8B1E3F]/35"
                    : "border-[#F97316]/45 bg-[#F97316]/10 text-[#FDBA74] hover:border-[#F97316]"
                }`}
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{isTourActive ? "End Tour" : "Guided Tour"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                }}
                aria-label="Minimize Portfolio Guide"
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
                aria-label="Dismiss Portfolio Guide"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#25232B] text-[#A19FA8] transition-colors hover:border-[#8B1E3F] hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-3.5 overflow-y-auto p-4">
            {isTourActive && activeTourStep ? (
              <div className="space-y-3">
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
                {/* Response Card */}
                <div className="rounded-lg border border-[#25232B] bg-[#060506]/90 p-3">
                  {currentEntry.id !== "welcome" && (
                    <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F97316] uppercase">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span className="truncate">{currentEntry.question}</span>
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[#E2DCE4]">
                    {currentEntry.answer}
                  </p>
                  {currentEntry.detail && (
                    <p className="mt-2 text-[11px] leading-relaxed text-[#A19FA8]">
                      {currentEntry.detail}
                    </p>
                  )}
                  {currentEntry.targetSectionId && currentEntry.targetLabel && (
                    <button
                      type="button"
                      onClick={() => onNavigate(currentEntry.targetSectionId!)}
                      className="font-ui mt-2.5 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F97316] uppercase transition-colors hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <span>{currentEntry.targetLabel}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Preset Topics */}
                <div>
                  <p className="font-ui mb-2 text-[10px] tracking-[0.2em] text-[#76747E] uppercase">
                    Ask About
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => handlePromptClick(prompt.id, prompt.label)}
                        className="cursor-pointer rounded-md border border-[#25232B] bg-[#0D0C11] px-2.5 py-1 text-[11px] text-[#E2DCE4] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        {prompt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question Input */}
                <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-0.5">
                  <label htmlFor="byte-guide-input" className="sr-only">
                    Ask about Mohammed Imraan&apos;s portfolio
                  </label>
                  <input
                    id="byte-guide-input"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask about FoodFlow, AWS, skills..."
                    className="min-w-0 flex-1 rounded-lg border border-[#25232B] bg-[#060506] px-3 py-1.5 text-xs text-[#F5F0EB] placeholder-[#76747E] transition-colors focus:border-[#F97316] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit portfolio question"
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#F97316] bg-[#F97316] text-[#060506] transition-colors hover:bg-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      ) : null}

      {/* Compact Mascot Trigger Pill */}
      <div className="flex items-center gap-2">
        {!expanded ? (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide Portfolio Guide"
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
          aria-label={expanded ? "Close Portfolio Guide" : "Open Portfolio Guide"}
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
              : "Portfolio Guide"}
          </span>
        </button>
      </div>
    </aside>
  );
}
