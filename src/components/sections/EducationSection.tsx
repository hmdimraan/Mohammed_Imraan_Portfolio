import type { CSSProperties } from "react";
import { BookOpen, Calendar, GraduationCap } from "lucide-react";
import { EDUCATION_DATA } from "@/data/education";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";

export function EducationSection() {
  return (
    <SectionContainer
      id="education"
      slideNumber="03"
      eyebrow="Education"
      title="Academic Foundation"
      subtitle="Undergraduate training in computer science theory, systems design, and software engineering."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <Card highlighted className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#B3271D] text-white shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-ui text-xs font-normal tracking-[0.28em] text-[#FF8C52] uppercase">
                      Undergraduate Degree
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold text-[#F4EDE4] sm:text-2xl">
                      {EDUCATION_DATA.institution}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#C9BAB0] sm:text-base">
                      {EDUCATION_DATA.degree}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0A0808] p-4">
                  <div className="flex items-center gap-2 font-ui text-xs tracking-[0.22em] text-[#8D8078] uppercase">
                    <Calendar className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    <span>Duration</span>
                  </div>
                  <p className="font-display mt-2 text-2xl tracking-wider text-[#F4EDE4]">
                    {EDUCATION_DATA.period}
                  </p>
                </div>

                <div className="rounded-xl border border-[#F97316]/35 bg-[#F97316]/10 p-4">
                  <p className="font-ui text-xs tracking-[0.22em] text-[#FFB488] uppercase">
                    Cumulative GPA
                  </p>
                  <p className="font-display mt-2 text-2xl tracking-wider text-[#FFF3E8]">
                    {EDUCATION_DATA.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {EDUCATION_DATA.schooling.map((item, idx) => (
              <Card
                key={item.level}
                style={{ "--stagger": idx + 1 } as CSSProperties}
                className="scene-reveal flex flex-col justify-between p-5 hover:border-[#FF5C2C]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui text-xs font-normal tracking-[0.26em] text-[#FF8C52] uppercase">
                      {item.level}
                    </span>
                    <span className="font-mono text-xs text-[#8D8078]">{item.period}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#F4EDE4]">
                    {item.institution}
                  </h3>
                </div>

                <div className="mt-3 border-t border-white/10 pt-2.5">
                  <p className="font-mono text-xs font-semibold text-[#FFB488]">{item.result}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Core CS Timeline Rail */}
        <Card className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/12 text-[#FF8C52]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#F4EDE4]">Core CS Curriculum</h3>
                <p className="text-xs text-[#8D8078]">
                  Reinforced across production systems &amp; DSA
                </p>
              </div>
            </div>

            <div className="relative ml-2 pl-5">
              <div
                aria-hidden="true"
                className="timeline-rail-draw absolute top-1 bottom-1 left-0 w-px bg-gradient-to-b from-[#F97316] via-[#C8382B]/70 to-transparent"
              />
              <ol className="space-y-3">
                {EDUCATION_DATA.coursework.map((course, idx) => (
                  <li
                    key={course}
                    style={{ "--stagger": idx + 1 } as CSSProperties}
                    className="scene-reveal relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#F97316] bg-[#0B0808] shadow-[0_0_8px_rgba(249,115,22,0.65)]"
                    />
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-[#F97316]/40">
                      <span className="text-xs font-semibold text-[#EDE3DA] sm:text-sm">
                        {course}
                      </span>
                      <span className="font-mono text-[11px] text-[#8D8078]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Card>
      </div>
    </SectionContainer>
  );
}
