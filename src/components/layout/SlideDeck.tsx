"use client";

import { useEffect, useRef, type AnimationEvent, type ReactNode } from "react";
import type { SlideDefinition } from "@/types/portfolio";
import type { ViewMode } from "@/hooks/useSlideNavigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Navbar } from "./Navbar";
import { SlideControls } from "./SlideControls";
import { ScrollScene } from "./ScrollScene";

interface SlideDeckProps {
  slides: SlideDefinition[];
  activeIndex: number;
  exitingIndex: number | null;
  transitionId: number;
  viewMode: ViewMode;
  hasPrev: boolean;
  hasNext: boolean;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleViewMode: () => void;
  onTransitionComplete: (transitionId: number) => void;
  renderSlides: ReactNode[];
}

export function SlideDeck({
  slides,
  activeIndex,
  exitingIndex,
  transitionId,
  viewMode,
  hasPrev,
  hasNext,
  onSelectSlide,
  onPrev,
  onNext,
  onToggleViewMode,
  onTransitionComplete,
  renderSlides,
}: SlideDeckProps) {
  const reducedMotion = useReducedMotion();
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Reset vertical scroll position whenever a slide becomes active
  useEffect(() => {
    if (viewMode !== "slide") return;
    const activeEl = slideRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollTop = 0;
    }
  }, [activeIndex, viewMode]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (viewMode !== "slide" || event.touches.length !== 1) return;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (viewMode !== "slide" || !touchStartRef.current || event.changedTouches.length !== 1) {
      return;
    }

    const deltaX = event.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = event.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    const isHorizontalSwipe = Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25;
    if (!isHorizontalSwipe) return;

    if (deltaX < 0 && hasNext) {
      onNext();
    } else if (deltaX > 0 && hasPrev) {
      onPrev();
    }
  };

  const handleIncomingAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.animationName === "unifiedStageIn") {
      onTransitionComplete(transitionId);
    }
  };

  const atmosphereOverlay = (
    <>
      <div
        aria-hidden="true"
        className="cinematic-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.045] mix-blend-overlay"
      />
      <div
        aria-hidden="true"
        className="cinematic-vignette pointer-events-none fixed inset-0 z-[1]"
      />
    </>
  );

  if (viewMode === "scroll") {
    return (
      <div className="cinematic-backdrop relative flex min-h-dvh flex-col">
        {atmosphereOverlay}
        <Navbar
          slides={slides}
          activeIndex={activeIndex}
          viewMode={viewMode}
          onSelectSlide={onSelectSlide}
          onToggleViewMode={onToggleViewMode}
        />
        <main className="relative z-10 flex-1">
          {renderSlides.map((slideContent, index) => (
            <ScrollScene
              key={slides[index].id}
              className={index > 0 ? "border-t border-[#FF9650]/10" : ""}
            >
              {slideContent}
            </ScrollScene>
          ))}
        </main>
      </div>
    );
  }

  const isTransitioning = exitingIndex !== null && !reducedMotion;

  return (
    <div className="cinematic-backdrop relative flex h-dvh flex-col overflow-hidden">
      {atmosphereOverlay}
      <Navbar
        slides={slides}
        activeIndex={activeIndex}
        viewMode={viewMode}
        onSelectSlide={onSelectSlide}
        onToggleViewMode={onToggleViewMode}
      />

      <main
        className="relative z-10 min-h-0 flex-1 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {renderSlides.map((slideContent, index) => {
          const isActive = index === activeIndex;
          const isExiting = isTransitioning && index === exitingIndex;
          const isVisible = isActive || isExiting;

          let stageClass = "";
          if (isTransitioning) {
            if (isActive) stageClass = "stage-enter";
            else if (isExiting) stageClass = "stage-exit";
          }

          return (
            <div
              key={slides[index].id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              aria-hidden={!isActive}
              inert={!isActive}
              onAnimationEnd={isActive && isTransitioning ? handleIncomingAnimationEnd : undefined}
              className={`slide-scroll absolute inset-0 flex flex-col overflow-y-auto will-change-[transform,opacity,filter] ${
                isActive
                  ? "is-scene-active z-20"
                  : isExiting
                    ? "pointer-events-none z-10"
                    : "pointer-events-none z-0 opacity-0"
              } ${isVisible ? "visible" : "invisible"} ${stageClass}`}
            >
              <div className="my-auto w-full">{slideContent}</div>
            </div>
          );
        })}

        {/* Coordinated atmospheric transition veil + subtle radial orange bloom */}
        {isTransitioning ? (
          <div
            key={`veil-${transitionId}`}
            aria-hidden="true"
            className="transition-veil pointer-events-none absolute inset-0 z-[15]"
          />
        ) : null}
      </main>

      <SlideControls
        slides={slides}
        activeIndex={activeIndex}
        hasPrev={hasPrev}
        hasNext={hasNext}
        onPrev={onPrev}
        onNext={onNext}
        onSelectSlide={onSelectSlide}
      />
    </div>
  );
}
