"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SlideDefinition } from "@/types/portfolio";

interface SlideControlsProps {
  slides: SlideDefinition[];
  activeIndex: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
}

export function SlideControls({
  slides,
  activeIndex,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onSelectSlide,
}: SlideControlsProps) {
  const activeSlide = slides[activeIndex];
  const nextSlide = hasNext ? slides[activeIndex + 1] : null;
  const progressPercent = ((activeIndex + 1) / slides.length) * 100;

  return (
    <footer
      aria-label="Slide navigation controls"
      className="relative z-20 shrink-0 border-t border-[#FF9650]/14 bg-[#070506]/92 backdrop-blur-xl"
    >
      {/* Glowing ember progress line */}
      <div className="h-[2px] w-full bg-white/[0.06]">
        <div
          className="h-full bg-gradient-to-r from-[#C8382B] via-[#F97316] to-[#FFB488] shadow-[0_0_12px_rgba(249,115,22,0.75)] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          aria-label="Previous section"
          className="font-ui inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-3 py-1.5 text-xs font-normal tracking-[0.16em] text-[#F4EDE4] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#FF9650]/25 disabled:hover:bg-[#15100E] disabled:hover:text-[#F4EDE4]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Prev</span>
        </button>

        {/* Center indicators */}
        <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${slide.number}: ${slide.title}`}
                  onClick={() => onSelectSlide(index)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isActive
                      ? "w-6 bg-[#F97316] shadow-[0_0_10px_rgba(249,115,22,0.75)]"
                      : "w-2 bg-white/20 hover:bg-[#F97316]/65"
                  }`}
                />
              );
            })}
          </div>
          <p
            className="max-w-full truncate text-center text-[11px] font-medium text-[#8D8078]"
            aria-live="polite"
          >
            <span className="font-mono font-semibold text-[#FF8C52]">{activeSlide?.number}</span>
            <span className="mx-1 text-[#5E534D]">/</span>
            <span className="font-mono text-[#A89A90]">
              {String(slides.length).padStart(2, "0")}
            </span>
            <span className="mx-1.5 text-[#5E534D]">·</span>
            <span className="font-ui tracking-[0.16em] text-[#E6DDD4] uppercase">
              {activeSlide?.title}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => (hasNext ? onNext() : onSelectSlide(0))}
          aria-label={
            nextSlide ? `Next section: ${nextSlide.title}` : "Done, return to Introduction"
          }
          className="font-ui inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-1.5 text-xs font-medium tracking-[0.16em] text-white uppercase shadow-[0_8px_22px_-8px_rgba(249,115,22,0.75)] transition-colors hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <span className="hidden sm:inline">{nextSlide ? nextSlide.label : "Done"}</span>
          <span className="sm:hidden">{nextSlide ? "Next" : "Done"}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
