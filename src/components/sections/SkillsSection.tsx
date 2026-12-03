import type { CSSProperties } from "react";
import {
  Brain,
  Cloud,
  Code,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/skills";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";

const SKILL_ICONS = [Code, Layout, Server, Database, Cloud, Brain, Wrench, Cpu];

export function SkillsSection() {
  return (
    <SectionContainer
      id="skills"
      slideNumber="06"
      eyebrow="Technical Skills"
      title="Languages, Frameworks & Cloud Stack"
      subtitle="Organized directly by engineering domain across full-stack, cloud serverless, AI/LLMs, and CS fundamentals."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
          return (
            <Card
              key={group.category}
              style={{ "--stagger": index * 0.7 } as CSSProperties}
              className="scene-reveal flex flex-col p-5 hover:border-[#FF5C2C]/55 hover:shadow-[0_18px_42px_-20px_rgba(249,115,22,0.28)]"
            >
              <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#F97316]/30 bg-[#F97316]/12 text-[#FF8C52]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-ui text-sm font-medium tracking-[0.14em] text-[#F4EDE4] uppercase">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#746860]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-[#0A0808]/90 px-2.5 py-1 text-[11px] font-medium text-[#D9CFC6] transition-colors hover:border-[#F97316]/45 hover:text-[#FFF3E8]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </SectionContainer>
  );
}
