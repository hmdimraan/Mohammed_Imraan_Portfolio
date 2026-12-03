"use client";

import { useCallback, useEffect, useState } from "react";
import type { SlideDefinition } from "@/types/portfolio";

export type ViewMode = "slide" | "scroll";

interface UseSlideNavigationOptions {
  slides: SlideDefinition[];
  initialIndex?: number;
}

interface NavState {
  activeIndex: number;
  exitingIndex: number | null;
  transitionId: number;
}

export function useSlideNavigation({
  slides,
  initialIndex = 0,
}: UseSlideNavigationOptions) {
  const [navState, setNavState] = useState<NavState>({
    activeIndex: initialIndex,
    exitingIndex: null,
    transitionId: 0,
  });
  const [viewMode, setViewModeState] = useState<ViewMode>("slide");

  const clampIndex = useCallback(
    (index: number) => Math.max(0, Math.min(slides.length - 1, index)),
    [slides.length],
  );

  const goToSlide = useCallback(
    (index: number) => {
      const nextIndex = clampIndex(index);

      setNavState((prev) => {
        if (nextIndex === prev.activeIndex) {
          return prev;
        }
        return {
          activeIndex: nextIndex,
          exitingIndex: viewMode === "slide" ? prev.activeIndex : null,
          transitionId: viewMode === "slide" ? prev.transitionId + 1 : prev.transitionId,
        };
      });

      const targetSlide = slides[nextIndex];
      if (targetSlide && typeof window !== "undefined") {
        if (viewMode === "scroll") {
          const element = document.getElementById(targetSlide.id);
          element?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        window.history.replaceState(null, "", `#${targetSlide.id}`);
      }
    },
    [clampIndex, slides, viewMode],
  );

  const goToSlideById = useCallback(
    (id: string) => {
      const idx = slides.findIndex((slide) => slide.id === id);
      if (idx !== -1) {
        goToSlide(idx);
      }
    },
    [goToSlide, slides],
  );

  const goNext = useCallback(() => {
    setNavState((prev) => {
      const nextIndex = clampIndex(prev.activeIndex + 1);
      if (nextIndex === prev.activeIndex) return prev;
      return {
        activeIndex: nextIndex,
        exitingIndex: viewMode === "slide" ? prev.activeIndex : null,
        transitionId: viewMode === "slide" ? prev.transitionId + 1 : prev.transitionId,
      };
    });
  }, [clampIndex, viewMode]);

  const goPrev = useCallback(() => {
    setNavState((prev) => {
      const nextIndex = clampIndex(prev.activeIndex - 1);
      if (nextIndex === prev.activeIndex) return prev;
      return {
        activeIndex: nextIndex,
        exitingIndex: viewMode === "slide" ? prev.activeIndex : null,
        transitionId: viewMode === "slide" ? prev.transitionId + 1 : prev.transitionId,
      };
    });
  }, [clampIndex, viewMode]);

  const completeTransition = useCallback((completedId: number) => {
    setNavState((prev) => {
      if (prev.transitionId !== completedId || prev.exitingIndex === null) {
        return prev;
      }
      return {
        ...prev,
        exitingIndex: null,
      };
    });
  }, []);

  const setViewMode = useCallback((nextOrUpdater: ViewMode | ((prev: ViewMode) => ViewMode)) => {
    setViewModeState((prev) => {
      const resolved = typeof nextOrUpdater === "function" ? nextOrUpdater(prev) : nextOrUpdater;
      return resolved;
    });
    setNavState((prev) => (prev.exitingIndex === null ? prev : { ...prev, exitingIndex: null }));
  }, []);

  // Keep URL hash synchronized after any navigation transition
  useEffect(() => {
    if (navState.transitionId === 0) return;
    const targetSlide = slides[navState.activeIndex];
    if (targetSlide && typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${targetSlide.id}`);
    }
  }, [navState.activeIndex, navState.transitionId, slides]);

  // Safety cleanup fallback if an animation is skipped (e.g. reduced motion or background tab)
  useEffect(() => {
    if (navState.exitingIndex === null) return;
    const currentId = navState.transitionId;
    const timer = window.setTimeout(() => {
      completeTransition(currentId);
    }, 760);
    return () => window.clearTimeout(timer);
  }, [completeTransition, navState.exitingIndex, navState.transitionId]);

  // Sync URL hash on mount (post-hydration) and on hashchange events
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const idx = slides.findIndex((slide) => slide.id === hash);
      if (idx !== -1) {
        setNavState((prev) =>
          prev.activeIndex === idx ? prev : { ...prev, activeIndex: idx, exitingIndex: null },
        );
      }
    };

    const frameId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [slides]);

  // Keyboard navigation in slide mode
  useEffect(() => {
    if (viewMode !== "slide") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, goToSlide, slides.length, viewMode]);

  return {
    activeIndex: navState.activeIndex,
    exitingIndex: navState.exitingIndex,
    transitionId: navState.transitionId,
    viewMode,
    setViewMode,
    goToSlide,
    goToSlideById,
    goNext,
    goPrev,
    completeTransition,
    hasPrev: navState.activeIndex > 0,
    hasNext: navState.activeIndex < slides.length - 1,
  };
}
