"use client";

import { useState } from "react";
import { AlignJustify, Columns3, Menu, X } from "lucide-react";
import type { SlideDefinition } from "@/types/portfolio";
import type { ViewMode } from "@/hooks/useSlideNavigation";
import { PROFILE_DATA } from "@/data/profile";

interface NavbarProps {
  slides: SlideDefinition[];
  activeIndex: number;
  viewMode: ViewMode;
  onSelectSlide: (index: number) => void;
  onToggleViewMode: () => void;
}

export function Navbar({
  slides,
  activeIndex,
  viewMode,
  onSelectSlide,
  onToggleViewMode,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (index: number) => {
    onSelectSlide(index);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-[#FF9650]/14 bg-[#070506]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleSelect(0)}
          className="flex cursor-pointer items-center gap-3 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#F97316]/50 bg-gradient-to-br from-[#F97316] to-[#B3271D] text-base tracking-wider text-white shadow-[0_0_20px_-4px_rgba(249,115,22,0.65)]">
            {PROFILE_DATA.initials}
          </span>
          <span className="hidden h-6 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span className="hidden flex-col sm:flex">
            <span className="font-ui text-xs font-medium tracking-[0.22em] text-[#F4EDE4] uppercase">
              {PROFILE_DATA.name}
            </span>
            <span className="font-ui text-[10px] font-light tracking-[0.28em] text-[#8D8078] uppercase">
              Full-Stack &amp; AI Developer
            </span>
          </span>
        </button>

        {/* Desktop slide links */}
        <nav aria-label="Portfolio sections" className="hidden items-center gap-1 xl:flex">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex && viewMode === "slide";
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSelect(index)}
                aria-current={isActive ? "step" : undefined}
                className={`font-ui cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-normal tracking-[0.18em] uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                  isActive
                    ? "bg-[#F97316]/15 text-[#FFB488] ring-1 ring-[#F97316]/45 shadow-[0_0_16px_-6px_rgba(249,115,22,0.55)]"
                    : "text-[#A89A90] hover:bg-white/[0.05] hover:text-[#F4EDE4]"
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onToggleViewMode();
            }}
            title={
              viewMode === "slide"
                ? "Switch to vertical scrolling view"
                : "Switch to horizontal slide view"
            }
            className="font-ui inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-3 py-1.5 text-xs font-normal tracking-[0.16em] text-[#F4EDE4] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            {viewMode === "slide" ? (
              <>
                <AlignJustify className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>Scroll View</span>
              </>
            ) : (
              <>
                <Columns3 className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>Slide View</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="section-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close section menu" : "Open section menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#FF9650]/25 bg-[#15100E] text-[#F4EDE4] transition-colors hover:border-[#F97316] hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile slide navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          id="section-navigation-drawer"
          aria-label="Mobile portfolio sections"
          className="border-t border-[#FF9650]/18 bg-[#0B0808]/98 px-4 py-3 shadow-2xl xl:hidden"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-1.5 sm:grid-cols-3">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex && viewMode === "slide";
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isActive
                      ? "bg-[#F97316]/15 text-[#FFB488] ring-1 ring-[#F97316]/45"
                      : "bg-white/[0.03] text-[#D9CFC6] hover:bg-white/[0.07]"
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#F97316]">{slide.number}</span>
                  <span className="truncate">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
