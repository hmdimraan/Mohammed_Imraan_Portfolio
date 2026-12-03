"use client";

import { useState, type CSSProperties } from "react";
import { Check, ExternalLink, GitBranch } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projects";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Badge } from "@/components/ui/Badge";

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <SectionContainer
      id="projects"
      slideNumber="05"
      eyebrow="Featured Projects"
      title="Selected Engineering Work"
      subtitle="Full-stack applications, multi-service retrieval engines, and event-driven serverless AI systems."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {PROJECTS_DATA.map((project, index) => {
          const hasLinks = Boolean(project.githubUrl || project.liveDemoUrl);
          const isHot = hoveredId === project.id;
          const isReceded = hoveredId !== null && !isHot;

          return (
            <article
              key={project.id}
              style={{ "--stagger": index + 1 } as CSSProperties}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              className={`depth-materialize group relative flex flex-col justify-between rounded-2xl border bg-gradient-to-br from-[#1C1412]/95 via-[#110D0C]/97 to-[#090707]/99 p-6 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isHot
                  ? "border-[#FF5C2C]/75 shadow-[inset_0_1px_0_rgba(255,190,140,0.16),0_26px_65px_-20px_rgba(249,115,22,0.45)] lg:-translate-y-1.5 lg:scale-[1.015]"
                  : isReceded
                    ? "border-[#FF9650]/12 shadow-[0_14px_38px_-20px_rgba(0,0,0,0.9)] lg:scale-[0.988] lg:opacity-75"
                    : "border-[#FF9650]/20 shadow-[inset_0_1px_0_rgba(255,190,140,0.08),0_20px_50px_-22px_rgba(0,0,0,0.92)]"
              }`}
            >
              {/* Subtle top ember rim glow on hover */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#F97316] to-transparent transition-opacity duration-300 ${
                  isHot ? "opacity-100" : "opacity-30"
                }`}
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  {project.badge ? <Badge variant="accent">{project.badge}</Badge> : <span />}
                  <span className="font-mono text-xs font-semibold text-[#C8382B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl tracking-wide text-[#F4EDE4] uppercase">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#FFB488]">{project.subtitle}</p>

                <p className="mt-3 text-sm leading-relaxed text-[#A89A90]">
                  {project.description}
                </p>

                {/* Key contributions */}
                <div className="mt-4">
                  <p className="font-ui text-[11px] font-medium tracking-[0.22em] text-[#8D8078] uppercase">
                    Key Contributions
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#E6DDD4]"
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

                {/* Verified outcomes */}
                <div className="mt-4 rounded-xl border border-[#F97316]/25 bg-[#0A0808]/90 p-3">
                  <p className="font-ui text-[11px] font-medium tracking-[0.22em] text-[#FF8C52] uppercase">
                    Verified Outcomes
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {project.results.map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-1.5 text-xs font-medium text-[#F4EDE4]"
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

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="px-2.5 py-0.5 text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {hasLinks ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-3.5 py-2 text-xs font-semibold text-[#F4EDE4] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <GitBranch className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live demo`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-8px_rgba(249,115,22,0.7)] transition-colors hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </SectionContainer>
  );
}
