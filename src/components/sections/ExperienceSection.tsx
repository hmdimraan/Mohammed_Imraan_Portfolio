import type { CSSProperties } from "react";
import { Briefcase, Calendar, CheckCircle2, ExternalLink, GitBranch } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/experience";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const IMPACT_STATS = [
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
      eyebrow="Professional Experience"
      title="Industry Internship"
      subtitle="Hands-on full-stack and applied LLM delivery in a production-oriented engineering workflow."
    >
      <div className="space-y-6">
        {EXPERIENCE_DATA.map((exp) => (
          <Card
            key={`${exp.company}-${exp.role}`}
            highlighted
            style={{ "--stagger": 1 } as CSSProperties}
            className="depth-materialize"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#B3271D] text-white shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#F4EDE4]">{exp.role}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#FFB488] sm:text-base">
                    {exp.company} · {exp.projectTitle}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#FF9650]/25 bg-[#0A0808] px-3.5 py-1.5 text-xs font-semibold text-[#EDE3DA] sm:self-auto">
                <Calendar className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Quantified highlights from resume */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  style={{ "--stagger": idx + 2 } as CSSProperties}
                  className="scene-reveal rounded-xl border border-white/10 bg-[#0A0808]/90 px-4 py-3"
                >
                  <p className="font-display text-2xl tracking-wider text-[#FF8C52]">
                    {stat.value}
                  </p>
                  <p className="font-ui mt-0.5 text-[11px] tracking-[0.18em] text-[#A89A90] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-3">
              {exp.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E6DDD4]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>

              {exp.githubUrl || exp.liveDemoUrl ? (
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  {exp.githubUrl ? (
                    <a
                      href={exp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${exp.projectTitle} source code on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-3.5 py-2 text-xs font-semibold text-[#F4EDE4] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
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
                      aria-label={`Open ${exp.projectTitle} live demo`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-8px_rgba(249,115,22,0.7)] transition-colors hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </SectionContainer>
  );
}
