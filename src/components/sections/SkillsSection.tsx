"use client";

import { useState, type CSSProperties } from "react";
import { SKILL_GROUPS } from "@/data/skills";
import { SectionContainer } from "@/components/ui/SectionContainer";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleGroups =
    selectedCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  return (
    <SectionContainer
      id="skills"
      slideNumber="06"
      eyebrow="Technical Skills"
      title="Engineering Stack & Capabilities"
      subtitle="Core languages, frontend frameworks, backend services, databases, cloud architecture, and AI/LLM workflows."
    >
      {/* Interactive Domain Selector */}
      <div
        role="tablist"
        aria-label="Filter technical skills by category"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`font-ui cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
            selectedCategory === "All"
              ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
              : "border-[#25232B] bg-[#0D0C11] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
          }`}
        >
          All Domains
        </button>

        {SKILL_GROUPS.map((group) => {
          const isSelected = selectedCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(group.category)}
              className={`font-ui cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                isSelected
                  ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
                  : "border-[#25232B] bg-[#0D0C11] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
              }`}
            >
              {group.category}
            </button>
          );
        })}
      </div>

      {/* Architectural Grid */}
      <div
        className={`grid gap-4 ${
          selectedCategory === "All"
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1"
        }`}
      >
        {visibleGroups.map((group, index) => {
          const originalIndex = SKILL_GROUPS.findIndex((g) => g.category === group.category);
          const numberLabel = String(originalIndex + 1).padStart(2, "0");
          const isLastFoundationCard =
            selectedCategory === "All" && originalIndex === SKILL_GROUPS.length - 1;

          return (
            <section
              key={group.category}
              aria-label={group.category}
              style={{ "--stagger": index * 0.6 } as CSSProperties}
              className={`reveal-up group relative flex flex-col rounded-xl border border-[#25232B] bg-[#0B0A0F]/90 p-5 transition-colors duration-200 hover:border-[#F97316]/45 sm:p-6 ${
                isLastFoundationCard ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#25232B] pb-3">
                <h3 className="font-ui text-sm font-medium tracking-[0.18em] text-[#F5F0EB] uppercase">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-[#F97316]">{numberLabel}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#25232B] bg-[#060506]/90 px-2.5 py-1 font-mono text-[11px] text-[#E2DCE4] transition-colors group-hover:border-[#34303D]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </SectionContainer>
  );
}
