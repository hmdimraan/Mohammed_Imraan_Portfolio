"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Download,
  FileSearch,
  FolderGit2,
  GraduationCap,
  HelpCircle,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { type NavigationShortcut } from "@/data/byteKnowledgeBase";
import { EDUCATION_DATA } from "@/data/education";
import { EXPERIENCE_DATA } from "@/data/experience";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { PROFILE_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import {
  analyzeJobDescriptionLocally,
  TARGET_ROLES,
  type PortfolioMatchAnalysis,
  type TargetRole,
} from "@/lib/recruiterMatcher";
import { Badge } from "@/components/ui/Badge";

export type RecruiterTab = "brief" | "matcher";

interface RecruiterModeModalProps {
  open: boolean;
  initialTab?: RecruiterTab;
  onClose: () => void;
  onNavigateShortcut: (shortcut: NavigationShortcut) => void;
  onAskByte: () => void;
}

const SAMPLE_JDS: Record<TargetRole, string> = {
  "Full-Stack Developer":
    "Seeking a Full-Stack Developer comfortable with React.js, Next.js or Angular, Node.js, Express.js, REST APIs, JWT/RBAC authentication, MongoDB or SQL Server, and Docker. Familiarity with LLM integrations or Kubernetes is a plus.",
  "Backend Developer":
    "Looking for a Backend Engineer experienced in building REST APIs with Node.js/Express or C# ASP.NET Core, relational databases (SQL Server, MariaDB, PostgreSQL), AWS Lambda, SQS, DynamoDB, and schema synchronization. Experience with Kafka or GraphQL is optional.",
  "Frontend Developer":
    "Hiring a Frontend Developer skilled in React.js, Redux Toolkit, TypeScript, Angular, HTML5, CSS3, responsive design, and performance optimization (Lighthouse). Bonus: GraphQL client state.",
  "Software Engineer":
    "Software Engineer role requiring strong CS fundamentals (Data Structures, Algorithms, OOP, DBMS, OS, Networks), C++ or Java/Python/TypeScript problem solving, full-stack web engineering, SQL, Git, and automated testing.",
  "AI / LLM Engineer":
    "AI / LLM Engineer to build structured JSON LLM workflows, prompt engineering, function calling/tool use, RAG, embeddings, semantic search, TF-IDF retrieval, Python/Flask APIs, and dataset evaluation. PyTorch or LangChain experience optional.",
};

export function RecruiterModeModal({
  open,
  initialTab = "brief",
  onClose,
  onNavigateShortcut,
  onAskByte,
}: RecruiterModeModalProps) {
  const [activeTab, setActiveTab] = useState<RecruiterTab>(initialTab);
  const [targetRole, setTargetRole] = useState<TargetRole>("Full-Stack Developer");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<PortfolioMatchAnalysis | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = () => {
    // Ephemeral privacy-by-design: clear pasted JD, tab, and analysis on close
    setJobDescription("");
    setAnalysis(null);
    setActiveTab(initialTab);
    onClose();
  };

  const handleReset = () => {
    setJobDescription("");
    setAnalysis(null);
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setJobDescription("");
        setAnalysis(null);
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const internship = EXPERIENCE_DATA[0];
  const totalCerts = ACHIEVEMENTS_DATA.certifications.reduce(
    (sum, group) => sum + group.credentials.length,
    0,
  );

  const handleShortcutClick = (shortcut: NavigationShortcut) => {
    handleClose();
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => onNavigateShortcut(shortcut));
    } else {
      onNavigateShortcut(shortcut);
    }
  };

  const handleAnalyze = () => {
    if (!jobDescription.trim()) return;
    const result = analyzeJobDescriptionLocally(jobDescription, targetRole);
    setAnalysis(result);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-mode-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040305]/86 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#25232B] bg-[#09080C] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)]">
        {/* Top Ember Accent Rule */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#8B1E3F] via-[#F97316] to-transparent"
        />

        {/* Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#25232B] bg-[#0B0A0F] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#F97316] uppercase">
                Recruiter Mode
              </p>
            </div>
            <h2
              id="recruiter-mode-title"
              className="font-display mt-1 text-2xl tracking-wide text-[#F5F0EB] uppercase sm:text-3xl"
            >
              Evidence-Based Candidate Explorer
            </h2>
            <p className="mt-1 text-xs text-[#A19FA8] sm:text-sm">
              Verified portfolio brief &amp; local browser-only job description evidence matching — zero
              invented claims.
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close Recruiter Mode"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#25232B] bg-[#110F16] text-[#A19FA8] transition-colors hover:border-[#F97316] hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Recruiter Explorer Views"
          className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#25232B] bg-[#08080B] px-5 py-3 sm:px-7"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "brief"}
              onClick={() => setActiveTab("brief")}
              className={`font-ui inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                activeTab === "brief"
                  ? "border-[#F97316] bg-[#F97316] font-semibold text-[#060506]"
                  : "border-[#25232B] bg-[#110F16] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>30-Second Candidate Brief</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "matcher"}
              onClick={() => setActiveTab("matcher")}
              className={`font-ui inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                activeTab === "matcher"
                  ? "border-[#F97316] bg-[#F97316] font-semibold text-[#060506]"
                  : "border-[#25232B] bg-[#110F16] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
              }`}
            >
              <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Job Description Matcher</span>
            </button>
          </div>

          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#76747E] sm:inline-flex">
            <Lock className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
            <span>100% Local · No Data Stored</span>
          </span>
        </div>

        {/* Scrollable Workspace Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {activeTab === "brief" ? (
            <div className="space-y-6">
              {/* Top Candidate Snapshot Grid */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5 lg:col-span-7">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#F97316] uppercase">
                    Candidate Identity
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#F5F0EB]">
                    {PROFILE_DATA.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#FDBA74]">
                    {PROFILE_DATA.roleTitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A19FA8] sm:text-sm">
                    Combines full-stack product delivery, cross-engine SQL synchronization, and
                    dataset-evaluated AI workflows backed by verified internship and leadership impact.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleShortcutClick({ label: "Explore Projects", sectionId: "projects" })}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#25232B] bg-[#141219] px-3 py-1.5 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74]"
                    >
                      <span>Jump to Projects</span>
                      <ArrowRight className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("matcher")}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#F97316]/45 bg-[#F97316]/10 px-3 py-1.5 text-xs font-semibold text-[#FDBA74] transition-colors hover:bg-[#F97316]/20"
                    >
                      <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Match Against a JD</span>
                    </button>
                  </div>
                </div>

                {/* Key Quick Metrics Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "View Education", sectionId: "education" })}
                    className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#25232B] bg-[#0D0C12] p-4 text-left transition-colors hover:border-[#F97316]/50"
                  >
                    <div className="flex items-center justify-between text-[#F97316]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                        Education
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="font-display text-2xl text-[#F5F0EB]">
                        CGPA {EDUCATION_DATA.cgpa}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A19FA8]">
                        {EDUCATION_DATA.shortName} · B.Tech CSE ({EDUCATION_DATA.period})
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "Explore Experience", sectionId: "experience" })}
                    className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#25232B] bg-[#0D0C12] p-4 text-left transition-colors hover:border-[#F97316]/50"
                  >
                    <div className="flex items-center justify-between text-[#F97316]">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                        Internship
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm font-bold text-[#F5F0EB]">{internship.role}</p>
                      <p className="mt-0.5 text-xs text-[#FDBA74]">{internship.company}</p>
                      <p className="font-mono text-[11px] text-[#A19FA8]">{internship.period}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "View Achievements", sectionId: "achievements" })}
                    className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#25232B] bg-[#0D0C12] p-4 text-left transition-colors hover:border-[#F97316]/50"
                  >
                    <div className="flex items-center justify-between text-[#F97316]">
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                        Problem Solving
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="font-display text-2xl text-[#F5F0EB]">
                        {ACHIEVEMENTS_DATA.leetcode.problemsSolved} ·{" "}
                        {ACHIEVEMENTS_DATA.leetcode.contestRating}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A19FA8]">
                        LeetCode ({ACHIEVEMENTS_DATA.leetcode.language}) · {totalCerts} Certifications
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "View Leadership", sectionId: "leadership" })}
                    className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#25232B] bg-[#0D0C12] p-4 text-left transition-colors hover:border-[#F97316]/50"
                  >
                    <div className="flex items-center justify-between text-[#F97316]">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                        Leadership
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="font-display text-2xl text-[#F5F0EB]">
                        {LEADERSHIP_DATA.metrics[0]?.value} · {LEADERSHIP_DATA.metrics[1]?.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A19FA8]">
                        {LEADERSHIP_DATA.role} — elected with over 72% of the student vote
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* 4 Featured Engineering Projects Summary */}
              <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#25232B] pb-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#F5F0EB]">
                      4 Featured Engineering Systems
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "All Projects", sectionId: "projects" })}
                    className="cursor-pointer font-mono text-[11px] text-[#FDBA74] hover:underline"
                  >
                    Open Projects Section
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {PROJECTS_DATA.map((project, idx) => (
                    <div
                      key={project.id}
                      className="flex flex-col justify-between rounded-lg border border-[#25232B] bg-[#08080B] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#F97316]">
                            0{idx + 1} · {project.badge}
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {project.categories.map((cat) => (
                              <span
                                key={cat}
                                className="rounded bg-[#141219] px-1.5 py-0.5 font-mono text-[10px] text-[#A19FA8]"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>
                        <h4 className="mt-1.5 text-base font-bold text-[#F5F0EB]">
                          {project.title}
                        </h4>
                        <p className="text-xs font-medium text-[#FDBA74]">{project.subtitle}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A19FA8]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#25232B]/70 pt-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleShortcutClick({
                              label: `Explore ${project.title}`,
                              sectionId: "projects",
                              projectId: project.id,
                            })
                          }
                          className="cursor-pointer rounded-md border border-[#25232B] bg-[#110F16] px-2.5 py-1 text-[11px] font-semibold text-[#F5F0EB] hover:border-[#F97316]/60 hover:text-[#FDBA74]"
                        >
                          View Project
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleShortcutClick({
                              label: `${project.title} Case Study`,
                              sectionId: "projects",
                              projectId: project.id,
                              openCaseStudy: true,
                            })
                          }
                          className="cursor-pointer rounded-md bg-[#F97316]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FDBA74] hover:bg-[#F97316]/25"
                        >
                          Case Study
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Stack Summary Strip */}
              <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#25232B] pb-3">
                  <h3 className="text-sm font-bold text-[#F5F0EB]">
                    Core Capabilities Snapshot ({SKILL_GROUPS.length} Domains)
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleShortcutClick({ label: "View Skills", sectionId: "skills" })}
                    className="cursor-pointer font-mono text-[11px] text-[#FDBA74] hover:underline"
                  >
                    View Full Skills Section
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-lg border border-[#25232B]/80 bg-[#08080B] p-3"
                    >
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
                        {group.category}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E2DCE4]">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Privacy & Transparency Notice */}
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#F97316]/30 bg-[#F97316]/8 px-3.5 py-2.5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5 text-xs text-[#E2DCE4]">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <p>
                    <strong>Browser-Only Processing:</strong> Pasted job descriptions are matched
                    strictly locally against verified portfolio evidence — never uploaded, logged, or
                    persisted. Closing or resetting clears your input immediately.
                  </p>
                </div>
              </div>

              {/* Role Selector & Job Description Input */}
              <div
                className={`rounded-xl border border-[#25232B] bg-[#0D0C12] ${
                  analysis ? "p-4" : "p-5"
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="recruiter-target-role"
                      className="font-ui block text-xs tracking-[0.2em] text-[#F97316] uppercase"
                    >
                      1. Target Role Focus
                    </label>
                    <select
                      id="recruiter-target-role"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value as TargetRole)}
                      className="mt-1.5 w-full rounded-lg border border-[#25232B] bg-[#08080B] px-3.5 py-2 text-sm text-[#F5F0EB] focus:border-[#F97316] focus:outline-none sm:max-w-xs"
                    >
                      {TARGET_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setJobDescription(SAMPLE_JDS[targetRole])}
                    className="cursor-pointer self-start rounded-lg border border-[#25232B] bg-[#141219] px-3 py-2 font-mono text-[11px] text-[#FDBA74] transition-colors hover:border-[#F97316]/60 sm:self-auto"
                  >
                    Load Sample {targetRole} JD
                  </button>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="recruiter-jd-input"
                      className="font-ui block text-xs tracking-[0.2em] text-[#F97316] uppercase"
                    >
                      2. Paste Job Description
                    </label>
                    <span className="font-mono text-[11px] text-[#76747E]">
                      {jobDescription.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    id="recruiter-jd-input"
                    rows={analysis ? 3 : 5}
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste role responsibilities, required technologies, databases, cloud tools, or CS qualifications here..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-[#25232B] bg-[#08080B] p-3 text-sm text-[#F5F0EB] placeholder:text-[#76747E] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!jobDescription.trim()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-xs font-bold tracking-wide text-[#060506] uppercase transition-colors hover:bg-[#FB923C] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <FileSearch className="h-4 w-4" aria-hidden="true" />
                    <span>Analyze Portfolio Match</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={!jobDescription && !analysis}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-4 py-2.5 text-xs font-semibold text-[#A19FA8] transition-colors hover:border-[#F97316]/60 hover:text-[#F5F0EB] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear / Reset</span>
                  </button>
                </div>
              </div>

              {/* Analysis Output */}
              {analysis ? (
                <div className="space-y-4">
                  {/* Transparent Coverage Summary */}
                  <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#25232B] pb-3">
                      <div>
                        <p className="font-mono text-[11px] font-semibold text-[#F97316] uppercase">
                          Evidence Coverage Report · {analysis.targetRole}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold text-[#F5F0EB]">
                          {analysis.detectedTermCount > 0
                            ? `${analysis.evidencedTermCount} of ${analysis.detectedTermCount} detected technical requirements evidenced in portfolio`
                            : "Role-aligned portfolio summary"}
                        </h3>
                      </div>
                      {analysis.detectedTermCount > 0 ? (
                        <Badge variant="accent">
                          {analysis.evidencedTermCount}/{analysis.detectedTermCount} Evidenced
                        </Badge>
                      ) : null}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A19FA8]">
                      {analysis.methodologyNote}
                    </p>
                    {analysis.isTooShort ? (
                      <p className="mt-2 text-xs text-[#FDBA74]">
                        Tip: Paste a fuller job description listing specific languages, frameworks,
                        databases, or architecture requirements for finer evidence matching.
                      </p>
                    ) : null}
                  </div>

                  {/* Matched Skills & Gaps Grid */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {/* Verified Matches */}
                    <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5 lg:col-span-7">
                      <div className="flex items-center gap-2 border-b border-[#25232B] pb-3">
                        <CheckCircle2 className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                        <h4 className="text-sm font-bold text-[#F5F0EB]">
                          Matched Verified Skills ({analysis.matchedSkills.length})
                        </h4>
                      </div>

                      {analysis.matchedSkills.length > 0 ? (
                        <ul className="mt-3 space-y-2.5">
                          {analysis.matchedSkills.map((item) => (
                            <li
                              key={item.skill}
                              className="rounded-lg border border-[#25232B] bg-[#08080B] p-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#F5F0EB]">
                                  {item.skill}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleShortcutClick(item.shortcut)}
                                  className="cursor-pointer font-mono text-[11px] text-[#FDBA74] hover:underline"
                                >
                                  {item.shortcut.label} →
                                </button>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#A19FA8]">
                                {item.evidenceSummary}
                              </p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-xs leading-relaxed text-[#A19FA8]">
                          No specific technical keywords matched in the pasted snippet. Review the
                          4 featured projects and 7 skill domains below for full capabilities.
                        </p>
                      )}
                    </div>

                    {/* Honest Requirements Not Evidenced */}
                    <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5 lg:col-span-5">
                      <div className="flex items-center gap-2 border-b border-[#25232B] pb-3">
                        <HelpCircle className="h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
                        <h4 className="text-sm font-bold text-[#F5F0EB]">
                          Requirements Not Evidenced ({analysis.unmatchedRequirements.length})
                        </h4>
                      </div>

                      {analysis.unmatchedRequirements.length > 0 ? (
                        <ul className="mt-3 space-y-2">
                          {analysis.unmatchedRequirements.map((gap) => (
                            <li
                              key={gap.term}
                              className="rounded-lg border border-[#8B1E3F]/45 bg-[#120A0E] p-3"
                            >
                              <p className="text-xs font-semibold text-[#F5F0EB]">{gap.term}</p>
                              <p className="mt-0.5 font-mono text-[11px] text-[#FDBA74]">
                                {gap.status}
                              </p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-xs leading-relaxed text-[#A19FA8]">
                          No separate unverified stack items detected from the checked catalog. Any
                          specialized domain requirements outside listed skills are{" "}
                          <span className="text-[#F5F0EB]">Not evidenced in this portfolio.</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Relevant Projects */}
                  <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5">
                    <h4 className="border-b border-[#25232B] pb-3 text-sm font-bold text-[#F5F0EB]">
                      Relevant Projects &amp; Evidence ({analysis.relevantProjects.length})
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {analysis.relevantProjects.map((project) => (
                        <div
                          key={project.id}
                          className="flex flex-col justify-between rounded-lg border border-[#25232B] bg-[#08080B] p-3.5"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#F5F0EB]">{project.title}</p>
                            <p className="text-xs text-[#FDBA74]">{project.subtitle}</p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#A19FA8]">
                              {project.evidenceSummary}
                            </p>
                            {project.matchedTerms.length > 0 ? (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {project.matchedTerms.map((term) => (
                                  <span
                                    key={term}
                                    className="rounded bg-[#F97316]/12 px-1.5 py-0.5 font-mono text-[10px] text-[#FDBA74]"
                                  >
                                    {term}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2 border-t border-[#25232B]/70 pt-2.5">
                            {project.links.map((link) => (
                              <button
                                key={link.label}
                                type="button"
                                onClick={() => handleShortcutClick(link.shortcut)}
                                className="cursor-pointer rounded border border-[#25232B] bg-[#110F16] px-2.5 py-1 text-[11px] font-semibold text-[#F5F0EB] hover:border-[#F97316]/60 hover:text-[#FDBA74]"
                              >
                                {link.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Relevant Experience & Supporting Evidence */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {analysis.relevantExperience ? (
                      <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5 lg:col-span-6">
                        <div className="flex items-center justify-between gap-2 border-b border-[#25232B] pb-3">
                          <h4 className="text-sm font-bold text-[#F5F0EB]">
                            Relevant Internship Experience
                          </h4>
                          <button
                            type="button"
                            onClick={() =>
                              handleShortcutClick(analysis.relevantExperience!.shortcut)
                            }
                            className="cursor-pointer font-mono text-[11px] text-[#FDBA74] hover:underline"
                          >
                            View Section →
                          </button>
                        </div>
                        <p className="mt-3 text-xs font-bold text-[#F5F0EB]">
                          {analysis.relevantExperience.role} · {analysis.relevantExperience.company}
                        </p>
                        <p className="font-mono text-[11px] text-[#76747E]">
                          {analysis.relevantExperience.period}
                        </p>
                        <ul className="mt-2.5 space-y-1.5">
                          {analysis.relevantExperience.evidenceBullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#E2DCE4]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div className="rounded-xl border border-[#25232B] bg-[#0D0C12] p-5 lg:col-span-6">
                      <h4 className="border-b border-[#25232B] pb-3 text-sm font-bold text-[#F5F0EB]">
                        Academic, Problem-Solving &amp; Leadership Evidence
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {analysis.supportingEvidence.map((item) => (
                          <li
                            key={item.title}
                            className="rounded-lg border border-[#25232B] bg-[#08080B] p-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#F5F0EB]">{item.title}</span>
                              <button
                                type="button"
                                onClick={() => handleShortcutClick(item.shortcut)}
                                className="cursor-pointer font-mono text-[11px] text-[#FDBA74] hover:underline"
                              >
                                {item.shortcut.label} →
                              </button>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#A19FA8]">
                              {item.detail}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Sticky Footer Quick Actions */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#25232B] bg-[#0B0A0F] px-4 py-2.5 sm:px-7 sm:py-3.5">
          <div className="flex flex-1 flex-wrap items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                handleClose();
                if (typeof window !== "undefined") {
                  window.requestAnimationFrame(() => onAskByte());
                } else {
                  onAskByte();
                }
              }}
              className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#F97316]/50 bg-[#F97316]/12 px-3 py-2 text-xs font-semibold text-[#FDBA74] transition-colors hover:bg-[#F97316]/22 sm:flex-none sm:px-3.5"
            >
              <Bot className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
              <span>Ask Byte</span>
            </button>

            {PROFILE_DATA.resumePdfUrl ? (
              <a
                href={PROFILE_DATA.resumePdfUrl}
                download={PROFILE_DATA.resumeFileName}
                className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#25232B] bg-[#141219] px-3 py-2 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74] sm:flex-none sm:px-3.5"
              >
                <Download className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Download Resume</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => handleShortcutClick({ label: "Contact Imraan", sectionId: "contact" })}
              className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F97316] px-3 py-2 text-xs font-semibold text-[#060506] transition-colors hover:bg-[#FB923C] sm:flex-none sm:px-3.5"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Contact Imraan</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="hidden cursor-pointer rounded-lg border border-[#25232B] px-3 py-1.5 text-xs font-semibold text-[#A19FA8] hover:text-[#F5F0EB] sm:inline-flex"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
