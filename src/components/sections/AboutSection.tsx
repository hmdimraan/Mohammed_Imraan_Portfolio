import type { CSSProperties } from "react";
import { ABOUT_PILLARS } from "@/data/about";
import { PROFILE_DATA } from "@/data/profile";
import { SectionContainer } from "@/components/ui/SectionContainer";

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      slideNumber="02"
      eyebrow="What I Do"
      title="I build full-stack applications and intelligent software systems."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Statement Column */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <p className="text-lg font-medium leading-relaxed text-[#F5F0EB] sm:text-xl lg:text-[1.3rem]">
              I work across frontend experiences, backend engineering, databases and AI-powered
              integrations — turning ideas into functional, scalable web applications.
            </p>
          </div>

          <div className="border-t border-[#25232B] pt-5">
            <p className="font-ui text-[11px] tracking-[0.26em] text-[#76747E] uppercase">
              Institution &amp; Trajectory
            </p>
            <p className="mt-1 font-mono text-sm font-medium text-[#FDBA74]">
              {PROFILE_DATA.institutionShort} · 2023–2027
            </p>
          </div>
        </div>

        {/* Right 2x2 Architectural Focus Grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#25232B] bg-[#25232B] sm:grid-cols-2 lg:col-span-7">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            return (
              <article
                key={pillar.title}
                style={{ "--stagger": idx + 1 } as CSSProperties}
                className="reveal-up group relative flex flex-col justify-between bg-[#09080C] p-6 transition-colors duration-300 hover:bg-[#0E0C12] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B1E3F] to-[#F97316] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#F97316]">
                      {indexLabel}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#25232B] transition-colors group-hover:bg-[#F97316]" />
                  </div>

                  <h3 className="text-base font-bold tracking-tight text-[#F5F0EB] sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A19FA8]">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-[#25232B]/80 pt-4">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E2DCE4]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
