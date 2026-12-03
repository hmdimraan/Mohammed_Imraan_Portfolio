import type { CSSProperties } from "react";
import { BrainCircuit, Cloud, Code2, Layers } from "lucide-react";
import { ABOUT_PILLARS, ABOUT_SUMMARY } from "@/data/about";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";

const PILLAR_ICONS = [Layers, BrainCircuit, Cloud, Code2];

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      slideNumber="02"
      eyebrow="About Me"
      title="Engineering Full-Stack & AI Systems"
      subtitle={ABOUT_SUMMARY}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ABOUT_PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
          const indexLabel = String(idx + 1).padStart(2, "0");
          return (
            <Card
              key={pillar.title}
              style={{ "--stagger": idx + 1 } as CSSProperties}
              className="mask-reveal flex flex-col justify-between hover:-translate-y-0.5 hover:border-[#FF5C2C]/55 hover:shadow-[0_22px_50px_-22px_rgba(249,115,22,0.3)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#F97316]/35 bg-[#F97316]/12 text-[#FF8C52]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-[#F4EDE4]">
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#746860]">{indexLabel}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A89A90]">{pillar.description}</p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-[#E6DDD4]">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </SectionContainer>
  );
}
