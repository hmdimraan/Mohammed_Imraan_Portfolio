import type { CSSProperties } from "react";
import { ArrowUpRight, Calendar, GitBranch } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/experience";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const IMPACT_TELEMETRY = [
  { value: "5", label: "REST API Domains" },
  { value: "2", label: "LLM Workflows" },
  { value: "560", label: "Reviews Evaluated" },
  { value: "8", label: "Restaurants Covered" },
];

export function ExperienceSection() {
  return (
    <SectionContainer
      id="experience"
      slideNumber="04"
      eyebrow="Experience"
      title="Industry Internship"
      subtitle="Full-stack engineering delivery, API security, third-party integrations, and LLM evaluation at Web Stack Academy."
    >
      <div className="space-y-8">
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

      </div>
    </SectionContainer>
  );
}
