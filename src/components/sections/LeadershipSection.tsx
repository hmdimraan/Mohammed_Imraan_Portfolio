import type { CSSProperties } from "react";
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
      subtitle="Elected student representation and campus-wide event execution at IIIT Tiruchirappalli."
    >
      <Card highlighted className="-mt-3 p-6 sm:-mt-4 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#25232B] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-ui text-xs tracking-[0.28em] text-[#F97316] uppercase">
              Elected Position
            </p>
            <h3 className="font-display mt-1.5 text-3xl tracking-wide text-[#F5F0EB] uppercase sm:text-4xl">
              {LEADERSHIP_DATA.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#A19FA8]">
              {LEADERSHIP_DATA.organization}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center self-start rounded-md border border-[#25232B] bg-[#08080B] px-3.5 py-2 font-mono text-xs text-[#A19FA8] md:self-auto">
            {LEADERSHIP_DATA.period}
          </span>
        </div>

        {/* Impact Metric Triad */}
        <dl className="grid grid-cols-1 gap-6 border-b border-[#25232B] py-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#25232B]">
          {LEADERSHIP_DATA.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              style={{ "--stagger": idx + 1 } as CSSProperties}
              className={`reveal-up ${idx === 0 ? "sm:pr-8" : "sm:px-8"}`}
            >
              <dd className="font-display text-4xl tracking-wide text-[#F97316] sm:text-5xl">
                {metric.value}
              </dd>
              <dt className="font-ui mt-1.5 text-xs tracking-[0.22em] text-[#A19FA8] uppercase">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ul className="space-y-3.5 lg:col-span-8">
            {LEADERSHIP_DATA.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#E2DCE4]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#25232B] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-ui mb-3 text-xs tracking-[0.24em] text-[#76747E] uppercase">
              Key Events &amp; Initiatives
            </p>
            <div className="flex flex-wrap gap-2">
              {LEADERSHIP_DATA.events.map((event) => (
                <Badge key={event} variant="accent">
                  {event}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </SectionContainer>
  );
}
