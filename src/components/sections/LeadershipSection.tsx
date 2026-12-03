import type { CSSProperties } from "react";
import { CheckCircle2, Users } from "lucide-react";
import { LEADERSHIP_DATA } from "@/data/leadership";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function LeadershipSection() {
  return (
    <SectionContainer
      id="leadership"
      slideNumber="07"
      eyebrow="Leadership"
      title="Campus Governance & Student Initiatives"
      subtitle="Elected student leadership coordinating large-scale events and student representation at IIIT Tiruchirappalli."
    >
      <Card highlighted>
        <div className="relative flex items-start gap-3.5 pb-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#B3271D] text-white shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)]">
            <Users className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-2xl tracking-wide text-[#F4EDE4] uppercase sm:text-3xl">
              {LEADERSHIP_DATA.role}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-[#FFB488]">
              {LEADERSHIP_DATA.organization}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="rule-draw absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#C8382B] via-[#F97316]/60 to-transparent"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LEADERSHIP_DATA.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              style={{ "--stagger": idx + 1 } as CSSProperties}
              className="mask-reveal rounded-xl border border-[#FF9650]/20 bg-[#0A0808]/90 p-4"
            >
              <p className="font-display text-3xl tracking-wider text-[#FF8C52]">{metric.value}</p>
              <p className="font-ui mt-1 text-xs tracking-[0.2em] text-[#A89A90] uppercase">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-3">
          {LEADERSHIP_DATA.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E6DDD4]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          <span className="font-ui mr-1 text-xs font-normal tracking-[0.24em] text-[#8D8078] uppercase">
            Key Events:
          </span>
          {LEADERSHIP_DATA.events.map((event) => (
            <Badge key={event} variant="accent">
              {event}
            </Badge>
          ))}
        </div>
      </Card>
    </SectionContainer>
  );
}
