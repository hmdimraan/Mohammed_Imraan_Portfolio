"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Calendar, ChevronDown, ChevronUp, GitBranch } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/experience";
import { EDUCATION_DATA } from "@/data/education";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const IMPACT_TELEMETRY = [
  { value: "5", label: "REST API Domains" },
  { value: "2", label: "LLM Workflows" },
  { value: "560", label: "Reviews Evaluated" },
  { value: "8", label: "Restaurants Covered" },
];

type TimelineTrack = "All" | "Education" | "Internship" | "Leadership" | "Achievements";

interface TimelineMilestone {
  id: string;
  track: Exclude<TimelineTrack, "All">;
  period: string;
  title: string;
  organization: string;
  identifyingDetail: string;
  /** Additional non-duplicative facts revealed on expand; empty if no extra documented facts exist. */
  expandedDetails: string[];
}

const TRACK_FILTERS: TimelineTrack[] = [
  "All",
  "Internship",
  "Education",
  "Leadership",
  "Achievements",
];

const MILESTONES: TimelineMilestone[] = [
  {
    id: "internship-wsa",
    track: "Internship",
    period: EXPERIENCE_DATA[0]?.period ?? "June 2026 – July 2026",
    title: EXPERIENCE_DATA[0]?.role ?? "MERN Stack Intern",
    organization: EXPERIENCE_DATA[0]?.company ?? "Web Stack Academy",
    identifyingDetail: EXPERIENCE_DATA[0]?.projectTitle ?? "FoodFlow – AI Food Ordering App",
    expandedDetails: [
      ...(EXPERIENCE_DATA[0]?.bullets ?? []),
      `Stack applied: ${(EXPERIENCE_DATA[0]?.technologies ?? []).join(", ")}`,
    ],
  },
  {
    id: "leadership-council",
    track: "Leadership",
    period: LEADERSHIP_DATA.period,
    title: LEADERSHIP_DATA.role,
    organization: LEADERSHIP_DATA.organization,
    identifyingDetail: "72%+ election vote share · 750+ students represented",
    expandedDetails: [
      "Coordinating directly with faculty and institute administration on student representation.",
      "Organized cultural, technical, and sports events including Aahladh, Atrang, and Amity Cup.",
      "Led campus-wide initiatives engaging 600+ students and secured administrative approval for month-long Ganesh Chaturthi celebrations.",
    ],
  },
  {
    id: "edu-btech",
    track: "Education",
    period: EDUCATION_DATA.period,
    title: EDUCATION_DATA.degree,
    organization: EDUCATION_DATA.institution,
    identifyingDetail: `CGPA: ${EDUCATION_DATA.cgpa}`,
    expandedDetails: EDUCATION_DATA.coursework.map(
      (course, idx) => `CS Foundation ${String(idx + 1).padStart(2, "0")}: ${course}`,
    ),
  },
  {
    id: "achievements-verified",
    track: "Achievements",
    period: "C++ & Verified Assessments",
    title: "Competitive Coding & Technical Credentials",
    organization: "LeetCode · InsiderOne · HackerRank",
    identifyingDetail: `${ACHIEVEMENTS_DATA.leetcode.problemsSolved} problems solved (${ACHIEVEMENTS_DATA.leetcode.language}) · ${ACHIEVEMENTS_DATA.leetcode.contestRating} rating`,
    expandedDetails: [
      `Algorithmic topics practiced: ${ACHIEVEMENTS_DATA.leetcode.topics.join(", ")}`,
      ...ACHIEVEMENTS_DATA.certifications.map(
        (group) =>
          `${group.provider} (${group.credentials.length} credentials): ${group.credentials.join(", ")}`,
      ),
    ],
  },
  {
    id: "edu-class-12",
    track: "Education",
    period: EDUCATION_DATA.schooling[0]?.period ?? "2022–2023",
    title: EDUCATION_DATA.schooling[0]?.level ?? "Class XII",
    organization:
      EDUCATION_DATA.schooling[0]?.institution ??
      "Velammal Higher Secondary School, Chennai, Tamil Nadu",
    identifyingDetail: EDUCATION_DATA.schooling[0]?.result ?? "85%",
    expandedDetails: [],
  },
  {
    id: "edu-class-10",
    track: "Education",
    period: EDUCATION_DATA.schooling[1]?.period ?? "2020–2021",
    title: EDUCATION_DATA.schooling[1]?.level ?? "Class X",
    organization:
      EDUCATION_DATA.schooling[1]?.institution ??
      "Velammal Higher Secondary School, Chennai, Tamil Nadu",
    identifyingDetail:
      EDUCATION_DATA.schooling[1]?.result ?? "All Pass (COVID-19 Assessment)",
    expandedDetails: [],
  },
];

export function ExperienceSection() {
  const [selectedTrack, setSelectedTrack] = useState<TimelineTrack>("All");
  const [expandedId, setExpandedId] = useState<string>("internship-wsa");

  const visibleMilestones =
    selectedTrack === "All"
      ? MILESTONES
      : MILESTONES.filter((m) => m.track === selectedTrack);

  return (
    <SectionContainer
      id="experience"
      slideNumber="04"
      eyebrow="Experience & Timeline"
      title="Industry Internship & Milestones"
      subtitle="End-to-end full-stack delivery alongside verified academic, leadership, and technical milestones."
    >
      <div className="space-y-10">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <Card
            key={`${exp.company}-${exp.role}`}
            highlighted
            style={{ "--stagger": idx + 1 } as CSSProperties}
            className="reveal-up p-6 sm:p-8 lg:p-10"
          >
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#25232B] pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-ui text-xs tracking-[0.28em] text-[#F97316] uppercase">
                  {exp.company}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F5F0EB] sm:text-3xl">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-sm text-[#FDBA74]">{exp.projectTitle}</p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-md border border-[#25232B] bg-[#08080B] px-3.5 py-2 font-mono text-xs text-[#A19FA8] md:self-auto">
                <Calendar className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Verified Scope Strip */}
            <dl className="grid grid-cols-2 gap-4 border-b border-[#25232B] py-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#25232B]">
              {IMPACT_TELEMETRY.map((stat, statIdx) => (
                <div
                  key={stat.label}
                  className={statIdx === 0 ? "sm:pr-6" : "sm:px-6"}
                >
                  <dt className="font-ui text-[11px] tracking-[0.22em] text-[#76747E] uppercase">
                    {stat.label}
                  </dt>
                  <dd className="font-display mt-1 text-3xl tracking-wide text-[#F5F0EB]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Asymmetric Breakdown: Responsibilities vs Stack & Links */}
            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-ui mb-4 text-xs tracking-[0.24em] text-[#76747E] uppercase">
                  Engineering Execution
                </p>
                <ul className="space-y-3.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#E2DCE4]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-[#25232B] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="font-ui mb-3 text-xs tracking-[0.24em] text-[#76747E] uppercase">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {exp.githubUrl || exp.liveDemoUrl ? (
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {exp.githubUrl ? (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${exp.projectTitle} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-3.5 py-2 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <GitBranch className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                    {exp.liveDemoUrl ? (
                      <a
                        href={exp.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${exp.projectTitle} Vercel deployment link`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-[#060506] transition-colors hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <span>Deployment</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </Card>
        ))}

        {/* Interactive Professional Timeline (non-repetitive hierarchy) */}
        <div className="rounded-xl border border-[#25232B] bg-[#0B0A0F]/85 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#25232B] pb-5 md:flex-row md:items-center">
            <div>
              <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                Interactive Timeline
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#F5F0EB] sm:text-xl">
                Education, Internship, Leadership &amp; Verified Milestones
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter professional timeline milestones"
              className="flex flex-wrap items-center gap-1.5"
            >
              {TRACK_FILTERS.map((track) => {
                const isSelected = selectedTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTrack(track)}
                    className={`font-ui cursor-pointer rounded-md border px-3 py-1 text-[11px] tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                      isSelected
                        ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
                        : "border-[#25232B] bg-[#08080B] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-6 pl-6">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-px bg-gradient-to-b from-[#F97316] via-[#8B1E3F] to-[#25232B]"
            />

            <div className="space-y-4">
              {visibleMilestones.map((item) => {
                const isExpandable = item.expandedDetails.length > 0;
                const isExpanded = isExpandable && expandedId === item.id;

                const headerContent = (
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold text-[#F97316] uppercase">
                        {item.track}
                      </span>
                      <span className="text-[#25232B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-xs text-[#76747E]">{item.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#F5F0EB] sm:text-base">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A19FA8]">{item.organization}</p>
                    <p className="mt-1 font-mono text-xs text-[#FDBA74]">
                      {item.identifyingDetail}
                    </p>
                  </div>
                );

                return (
                  <div key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 bg-[#08080B] ${
                        isExpanded ? "border-[#F97316]" : "border-[#8B1E3F]"
                      }`}
                    />

                    <div
                      className={`rounded-lg border transition-colors ${
                        isExpanded
                          ? "border-[#F97316]/45 bg-[#100E15]"
                          : "border-[#25232B] bg-[#08080B]/80 hover:border-[#3D3847]"
                      }`}
                    >
                      {isExpandable ? (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? "" : item.id)}
                          aria-expanded={isExpanded}
                          className="flex w-full cursor-pointer items-start justify-between gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                        >
                          {headerContent}
                          <span className="mt-1 shrink-0 text-[#A19FA8]">
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      ) : (
                        <div className="p-4">{headerContent}</div>
                      )}

                      {isExpanded ? (
                        <div className="border-t border-[#25232B] px-4 pt-3 pb-4">
                          <ul className="space-y-1.5">
                            {item.expandedDetails.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#E2DCE4]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
