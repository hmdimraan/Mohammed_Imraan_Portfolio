import type { CSSProperties } from "react";
import { EDUCATION_DATA } from "@/data/education";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";

export function EducationSection() {
  return (
    <SectionContainer
      id="education"
      slideNumber="03"
      eyebrow="Education"
      title="Academic Timeline"
      subtitle="Undergraduate training in computer science theory, systems design, and foundational schooling."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Chronological Education Progression */}
        <div className="relative pl-6 lg:col-span-7">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-px bg-gradient-to-b from-[#F97316] via-[#8B1E3F] to-[#25232B]"
          />

          <div className="space-y-6">
            {/* Primary Degree: B.Tech CSE */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[#F97316] bg-[#08080B]"
              />
              <Card highlighted>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                    Undergraduate Degree
                  </span>
                  <span className="font-mono text-xs text-[#A19FA8]">
                    {EDUCATION_DATA.period}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#F5F0EB] sm:text-2xl">
                  {EDUCATION_DATA.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A19FA8] sm:text-base">
                  {EDUCATION_DATA.degree}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-[#25232B] pt-4">
                  <div>
                    <p className="font-ui text-[11px] tracking-[0.22em] text-[#76747E] uppercase">
                      Cumulative GPA
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-semibold text-[#FDBA74]">
                      {EDUCATION_DATA.cgpa}
                    </p>
                  </div>
                  <div className="h-8 w-px bg-[#25232B]" aria-hidden="true" />
                  <div>
                    <p className="font-ui text-[11px] tracking-[0.22em] text-[#76747E] uppercase">
                      Institution Code
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-[#F5F0EB]">
                      {EDUCATION_DATA.shortName}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Class XII & Class X */}
            {EDUCATION_DATA.schooling.map((item, idx) => (
              <div
                key={item.level}
                style={{ "--stagger": idx + 2 } as CSSProperties}
                className="reveal-up relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[29px] h-2.5 w-2.5 rounded-full border border-[#8B1E3F] bg-[#08080B]"
                />
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-ui text-xs tracking-[0.24em] text-[#FDBA74] uppercase">
                      {item.level}
                    </span>
                    <span className="font-mono text-xs text-[#76747E]">{item.period}</span>
                  </div>
                  <div className="mt-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="text-base font-semibold text-[#F5F0EB]">{item.institution}</h3>
                    <p className="shrink-0 font-mono text-xs font-semibold text-[#F97316]">
                      {item.result}
                    </p>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Core CS Curriculum Index */}
        <div className="lg:col-span-5">
          <Card className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#25232B] pb-4">
                <div>
                  <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                    Core Curriculum
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#F5F0EB]">
                    Computer Science Foundations
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#76747E]">
                  0{EDUCATION_DATA.coursework.length}
                </span>
              </div>

              <ol className="mt-4 divide-y divide-[#25232B]/75">
                {EDUCATION_DATA.coursework.map((course, idx) => (
                  <li
                    key={course}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm"
                  >
                    <span className="font-medium text-[#F5F0EB]">{course}</span>
                    <span className="font-mono text-xs text-[#76747E]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-6 border-t border-[#25232B] pt-4 text-xs leading-relaxed text-[#76747E]">
              Applied across RESTful architectures, indexing and query design, asynchronous job
              queues, and algorithmic optimization.
            </p>
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
