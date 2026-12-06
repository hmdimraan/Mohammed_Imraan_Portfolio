"use client";

import type { SlideDefinition } from "@/types/portfolio";

interface SectionTelemetryProps {
  sections: SlideDefinition[];
  activeId: string;
  onNavigate: (id: string) => void;
}

/**
 * Minimal futuristic right-edge chapter telemetry rail shown on wide viewports.
 */
export function SectionTelemetry({
  sections,
  activeId,
  onNavigate,
}: SectionTelemetryProps) {
  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId),
  );
  const current = sections[activeIndex];

  return (
    <aside
      aria-label="Section index"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
    >
      <span className="font-mono text-[10px] tracking-[0.22em] text-[#76747E] uppercase">
        {current?.number ?? "01"} / {String(sections.length).padStart(2, "0")}
      </span>

      <nav aria-label="Chapter quick jump" className="flex flex-col items-end gap-2">
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              aria-label={`Jump to ${section.number} ${section.title}`}
              aria-current={isActive ? "step" : undefined}
              className="group flex cursor-pointer items-center gap-2 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <span
                className={`font-ui text-[10px] tracking-[0.2em] uppercase transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-[#FDBA74] opacity-100"
                    : "translate-x-1 text-[#76747E] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {section.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#F97316]"
                    : "w-2.5 bg-[#25232B] group-hover:w-4 group-hover:bg-[#A19FA8]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
