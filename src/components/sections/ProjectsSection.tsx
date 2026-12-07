"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, FileText, GitBranch, X } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { PROJECTS_DATA } from "@/data/projects";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Badge } from "@/components/ui/Badge";

const CATEGORY_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Full Stack",
  "Frontend",
  "Backend",
  "AI",
];

interface SchematicNode {
  label: string;
  detail: string;
  explanation: string;
}

const PROJECT_SCHEMATICS: Record<
  string,
  {
    code: string;
    domainLabel: string;
    nodes: SchematicNode[];
  }
> = {
  foodflow: {
    code: "SYS-01 // MERN + LLM",
    domainLabel: "5-Domain API + 2 Schema-Validated LLM Pipelines",
    nodes: [
      {
        label: "Client Store",
        detail: "React.js · Redux Toolkit",
        explanation:
          "Centralized Redux Toolkit state managing menus, cart operations, coupon state, and order workflows across customer flows.",
      },
      {
        label: "5 REST Domains",
        detail: "Users · Restaurants · Menus · Cart · Orders",
        explanation:
          "Express.js + MongoDB RESTful endpoints secured with JWT-protected routes and role-based access control (RBAC).",
      },
      {
        label: "LLM Workflows",
        detail: "5-Attr Metadata · 560-Review Sentiment",
        explanation:
          "Prompt engineering, tool use, context memory, and schema-validated JSON output evaluated on 560 reviews across 8 restaurants.",
      },
      {
        label: "Integrations",
        detail: "JWT / RBAC · Stripe · Cloudinary · Nodemailer",
        explanation:
          "Asynchronous payment processing with Stripe, media uploads via Cloudinary, order notifications via Nodemailer, and Vercel deployment.",
      },
    ],
  },
  shopsphere: {
    code: "SYS-02 // MULTI-SERVICE + AI",
    domainLabel: "4-Signal Hybrid Recommendation & Semantic Retrieval",
    nodes: [
      {
        label: "Storefront SPA",
        detail: "Angular · TypeScript · 90+ Lighthouse",
        explanation:
          "Angular storefront covering semantic search, product discovery, cart, checkout, order history, reviews, and PDF invoices.",
      },
      {
        label: "Core Commerce API",
        detail: "ASP.NET Core · EF Core · SQL Server",
        explanation:
          "C# / ASP.NET Core REST APIs backed by Entity Framework Core and Microsoft SQL Server for payments, inventory, cancellation, and refunds.",
      },
      {
        label: "Flask AI Engine",
        detail: "TF-IDF · Embeddings · Cosine Similarity",
        explanation:
          "Dedicated Python/Flask AI microservice computing semantic similarity over a dynamic product index.",
      },
      {
        label: "4-Signal Ranking",
        detail: "Content · Behaviour · Bought-Together · Trending",
        explanation:
          "Hybrid recommender blending four weighted relevance signals, verified at 85%+ recommendation relevance across 30 test cases.",
      },
    ],
  },
  databasesync: {
    code: "SYS-03 // .NET 10 + C#",
    domainLabel: "SQL Server to MariaDB Schema & Data Sync Pipeline",
    nodes: [
      {
        label: "Source Discovery",
        detail: "SQL Server · GetAllTables · Metadata",
        explanation:
          "Queries SQL Server stored procedures and INFORMATION_SCHEMA.COLUMNS via Microsoft.Data.SqlClient to read table definitions and DataTable row sets.",
      },
      {
        label: "Schema Sync Engine",
        detail: "SchemaComparer · CREATE · ALTER · DROP",
        explanation:
          "Maps SQL Server types and primary keys to MariaDB (InnoDB / utf8mb4), creating new tables, dropping extra ones, and adding or dropping columns.",
      },
      {
        label: "Data & SHA-256 Sync",
        detail: "DataSynchronizer · SHA-256 · Full Refresh",
        explanation:
          "Serializes table rows into pipe-delimited SHA-256 digests and executes TRUNCATE + escaped INSERT batches via MySql.Data.",
      },
      {
        label: "State & Logging",
        detail: "TableHashes.json · SyncLogs.txt · appsettings.json",
        explanation:
          "Persists table hashes with Newtonsoft.Json, reads configuration bindings, and writes timestamped operational logs.",
      },
    ],
  },
  "feedback-intelligence": {
    code: "SYS-04 // AWS SERVERLESS",
    domainLabel: "Event-Driven Asynchronous Pipeline with DLQ Resilience",
    nodes: [
      {
        label: "Edge Ingestion",
        detail: "API Gateway · Validation Lambda",
        explanation:
          "API Gateway receives customer feedback requests and triggers a Node.js ingestion Lambda to validate input schemas.",
      },
      {
        label: "Async Queueing",
        detail: "Amazon SQS · Dead-Letter Queue (DLQ)",
        explanation:
          "Decouples ingestion from LLM processing via SQS with Dead-Letter Queues and partial batch-failure reporting in AWS SAM.",
      },
      {
        label: "AI Worker Lambda",
        detail: "LLM Sentiment & Insight Extraction",
        explanation:
          "SQS-triggered worker Lambda calls an LLM API asynchronously to extract structured sentiment insights.",
      },
      {
        label: "State & Telemetry",
        detail: "DynamoDB · CloudWatch · AWS SAM",
        explanation:
          "Stores extracted insights in DynamoDB with CloudWatch logging and observability, backed by 9 passing automated tests.",
      },
    ],
  },
};

export interface RequestedProjectAction {
  projectId: string;
  openCaseStudy?: boolean;
  nonce: number;
}

interface ProjectsSectionProps {
  requestedProject?: RequestedProjectAction | null;
}

export function ProjectsSection({ requestedProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<ProjectItem | null>(null);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!requestedProject) return;
    const targetProject = PROJECTS_DATA.find((p) => p.id === requestedProject.projectId);
    if (!targetProject) return;

    const frame = window.requestAnimationFrame(() => {
      setSelectedCategory("All");
      setActiveId(targetProject.id);

      window.requestAnimationFrame(() => {
        const el = document.getElementById(`project-${targetProject.id}`);
        if (el) {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        }
        if (requestedProject.openCaseStudy) {
          setSelectedLayerIdx(0);
          setCaseStudyProject(targetProject);
        }
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [requestedProject]);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.categories.includes(selectedCategory));

  useEffect(() => {
    if (!caseStudyProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCaseStudyProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [caseStudyProject]);

  const activeSchematic = caseStudyProject
    ? PROJECT_SCHEMATICS[caseStudyProject.id]
    : null;
  const activeLayer = activeSchematic?.nodes[selectedLayerIdx] ?? activeSchematic?.nodes[0];

  return (
    <SectionContainer
      id="projects"
      slideNumber="05"
      eyebrow="Selected Projects"
      title="Featured Engineering Work"
      subtitle="Full-stack web platforms, multi-service hybrid retrieval engines, cross-database synchronization tooling, and event-driven serverless AI pipelines."
    >
      {/* Interactive Category Filters */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by engineering category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`font-ui cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                  isSelected
                    ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
                    : "border-[#25232B] bg-[#0D0C11] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
                }`}
              >
                {category === "All" ? "All Projects" : category}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[#76747E]" aria-live="polite">
          Showing {filteredProjects.length} of {PROJECTS_DATA.length} projects
        </p>
      </div>

      {/* Project Showcase List */}
      <div className="space-y-8">
        {filteredProjects.map((project, index) => {
          const schematic = PROJECT_SCHEMATICS[project.id];
          const isHighlighted = activeId === project.id;
          const originalIndex = PROJECTS_DATA.findIndex((p) => p.id === project.id);
          const indexStr = String((originalIndex >= 0 ? originalIndex : index) + 1).padStart(
            2,
            "0",
          );

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              style={{ "--stagger": index + 1 } as CSSProperties}
              onMouseEnter={() => setActiveId(project.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocusCapture={() => setActiveId(project.id)}
              onBlurCapture={() => setActiveId(null)}
              className={`reveal-up group relative scroll-mt-24 overflow-hidden rounded-xl border bg-[#0B0A0F]/90 transition-[border-color,box-shadow] duration-300 ${
                isHighlighted
                  ? "border-[#F97316]/55 shadow-[0_28px_70px_-30px_rgba(249,115,22,0.28)]"
                  : "border-[#25232B] hover:border-[#3D3847]"
              }`}
            >
              {/* Top ember-crimson hairline */}
              <div
                aria-hidden="true"
                className={`h-[2px] w-full bg-gradient-to-r from-[#8B1E3F] via-[#F97316] to-transparent transition-opacity duration-300 ${
                  isHighlighted ? "opacity-100" : "opacity-45"
                }`}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Abstract Architecture Schematic Canvas */}
                <div
                  className={`relative flex flex-col justify-between overflow-hidden border-b border-[#25232B] bg-[#060506] p-5 sm:p-8 lg:col-span-5 lg:border-b-0 ${
                    index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(139,30,63,0.28),rgba(249,115,22,0.08)_45%,transparent_72%)] blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#F97316]">
                      {schematic?.code ?? `SYS-${indexStr}`}
                    </span>
                    <span className="font-display text-4xl leading-none text-white/[0.06]">
                      {indexStr}
                    </span>
                  </div>

                  {/* Clean Node Flow Diagram without truncation */}
                  <div className="relative my-6 space-y-2.5">
                    {schematic?.nodes.map((node, nodeIdx) => (
                      <div
                        key={node.label}
                        className="relative flex flex-col items-start gap-1 rounded-lg border border-[#25232B] bg-[#0C0B10]/95 px-3.5 py-2.5 transition-colors duration-200 group-hover:border-[#3D3847] sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                      >
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10px] text-[#76747E]">
                            0{nodeIdx + 1}
                          </span>
                          <span className="text-xs font-semibold text-[#F5F0EB]">
                            {node.label}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] leading-snug text-[#A19FA8] sm:text-right">
                          {node.detail}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="relative border-t border-[#25232B] pt-3 font-mono text-[11px] leading-relaxed text-[#76747E]">
                    {schematic?.domainLabel ?? project.subtitle}
                  </p>
                </div>

                {/* Editorial Project Details */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {project.badge ? <Badge variant="accent">{project.badge}</Badge> : <span />}
                      <span className="font-mono text-xs text-[#76747E]">{project.subtitle}</span>
                    </div>

                    <h3 className="font-display mt-3 text-3xl tracking-wide text-[#F5F0EB] uppercase sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A19FA8] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <p className="font-ui mb-2.5 text-[11px] tracking-[0.24em] text-[#76747E] uppercase">
                          Architecture &amp; Contributions
                        </p>
                        <ul className="space-y-2">
                          {project.contributions.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E2DCE4]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-[#25232B] bg-[#08080B]/85 p-4">
                        <p className="font-ui mb-2.5 text-[11px] tracking-[0.24em] text-[#FDBA74] uppercase">
                          Verified Outcomes
                        </p>
                        <ul className="space-y-2">
                          {project.results.map((result) => (
                            <li
                              key={result}
                              className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[#F5F0EB]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]"
                                aria-hidden="true"
                              />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Stack & Links */}
                  <div className="mt-6 border-t border-[#25232B] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setSelectedLayerIdx(0);
                          setCaseStudyProject(project);
                        }}
                        aria-label={`View ${project.title} technical case study`}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#F97316]/45 bg-[#141118] px-4 py-2 text-xs font-semibold text-[#FDBA74] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                        <span>Case Study</span>
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-4 py-2 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                        >
                          <GitBranch className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                          <span>GitHub Repository</span>
                        </a>
                      ) : null}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} Vercel deployment`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-4 py-2 text-xs font-semibold text-[#060506] transition-colors hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Enhanced Engineering Case Study Modal with Interactive Architecture Diagram */}
      {caseStudyProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setCaseStudyProject(null);
            }
          }}
        >
          <div className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#25232B] bg-[#0B0A0F] p-6 shadow-2xl sm:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8B1E3F] via-[#F97316] to-transparent"
            />

            <div className="flex items-start justify-between gap-4 border-b border-[#25232B] pb-4">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#F97316] uppercase">
                  Engineering Case Study · {caseStudyProject.badge ?? "Architecture"}
                </p>
                <h3
                  id="case-study-dialog-title"
                  className="font-display mt-1 text-3xl tracking-wide text-[#F5F0EB] uppercase"
                >
                  {caseStudyProject.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#A19FA8]">{caseStudyProject.subtitle}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setCaseStudyProject(null)}
                aria-label="Close case study dialog"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#25232B] bg-[#110F16] text-[#F5F0EB] transition-colors hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Purpose & Problem */}
              <div>
                <h4 className="font-ui text-xs tracking-[0.22em] text-[#F97316] uppercase">
                  Purpose &amp; Architecture Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#E2DCE4]">
                  {caseStudyProject.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A19FA8]">
                  {caseStudyProject.caseStudy.architectureSummary}
                </p>
              </div>

              {/* Interactive System Layer Diagram */}
              {activeSchematic ? (
                <div className="rounded-xl border border-[#25232B] bg-[#060506] p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h4 className="font-ui text-xs tracking-[0.22em] text-[#F97316] uppercase">
                      Interactive Architecture Flow
                    </h4>
                    <span className="font-mono text-[10px] text-[#76747E]">
                      Select any node to inspect layer details
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="System architecture layers"
                    className="grid grid-cols-1 gap-2 sm:grid-cols-4"
                  >
                    {activeSchematic.nodes.map((node, idx) => {
                      const isActiveNode = selectedLayerIdx === idx;
                      return (
                        <button
                          key={node.label}
                          type="button"
                          role="tab"
                          aria-selected={isActiveNode}
                          onClick={() => setSelectedLayerIdx(idx)}
                          className={`relative flex cursor-pointer flex-col items-start rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                            isActiveNode
                              ? "border-[#F97316] bg-[#141016]"
                              : "border-[#25232B] bg-[#0B0A0F] hover:border-[#3D3847]"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-1">
                            <span className="font-mono text-[10px] text-[#F97316]">
                              0{idx + 1}
                            </span>
                            {idx < activeSchematic.nodes.length - 1 ? (
                              <ArrowRight
                                className="hidden h-3 w-3 text-[#76747E] sm:block"
                                aria-hidden="true"
                              />
                            ) : null}
                          </div>
                          <span className="mt-1 text-xs font-semibold text-[#F5F0EB]">
                            {node.label}
                          </span>
                          <span className="mt-0.5 font-mono text-[10px] text-[#A19FA8]">
                            {node.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {activeLayer ? (
                    <div className="mt-3 rounded-lg border border-[#F97316]/30 bg-[#0D0C12] p-3.5">
                      <p className="font-mono text-xs font-semibold text-[#FDBA74]">
                        {activeLayer.label} — {activeLayer.detail}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E2DCE4]">
                        {activeLayer.explanation}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div>
                <h4 className="font-ui text-xs tracking-[0.22em] text-[#F97316] uppercase">
                  Implemented Features &amp; Details
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {caseStudyProject.caseStudy.implementationHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A19FA8]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-ui text-xs tracking-[0.22em] text-[#F97316] uppercase">
                  Engineering Decisions &amp; Verification
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {caseStudyProject.caseStudy.engineeringDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F0EB]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#F97316]"
                        aria-hidden="true"
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-ui mb-2.5 text-xs tracking-[0.22em] text-[#76747E] uppercase">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {caseStudyProject.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#25232B] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {caseStudyProject.githubUrl ? (
                  <a
                    href={caseStudyProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-4 py-2 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/70"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : null}

                {caseStudyProject.liveDemoUrl ? (
                  <a
                    href={caseStudyProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-4 py-2 text-xs font-semibold text-[#060506] transition-colors hover:bg-[#FB923C]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => setCaseStudyProject(null)}
                className="font-ui cursor-pointer rounded-lg border border-[#25232B] px-4 py-2 text-xs tracking-[0.18em] text-[#A19FA8] uppercase hover:text-[#F5F0EB]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </SectionContainer>
  );
}
