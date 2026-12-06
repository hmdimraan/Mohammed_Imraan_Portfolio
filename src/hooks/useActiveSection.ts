"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SlideDefinition } from "@/types/portfolio";

interface ScrollLock {
  id: string;
  targetY: number;
  until: number;
}

export function useActiveSection(sections: SlideDefinition[]) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "hero");
  const lockRef = useRef<ScrollLock | null>(null);

  const computeTargetY = useCallback((id: string): number => {
    if (typeof window === "undefined") return 0;
    if (id === "hero") return 0;

    const target = document.getElementById(id);
    if (!target) return 0;

    const header = document.querySelector("header");
    const headerHeight = header ? header.getBoundingClientRect().height : 66;
    const rawTarget = window.scrollY + target.getBoundingClientRect().top - headerHeight - 24;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    return Math.max(0, Math.min(maxScroll, rawTarget));
  }, []);

  const computeActiveFromScroll = useCallback(() => {
    if (typeof window === "undefined") return;

    const lock = lockRef.current;
    if (lock) {
      const arrived = Math.abs(window.scrollY - lock.targetY) <= 6;
      if (!arrived && Date.now() < lock.until) {
        return;
      }
      lockRef.current = null;
    }

    const docEl = document.documentElement;
    const atBottom =
      window.innerHeight + window.scrollY >= docEl.scrollHeight - 28;
    if (atBottom && sections.length > 0) {
      setActiveId(sections[sections.length - 1].id);
      return;
    }

    if (window.scrollY < 48 && sections.length > 0) {
      setActiveId(sections[0].id);
      return;
    }

    const triggerY = 148;
    let current = sections[0]?.id ?? "hero";
    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerY) {
        current = section.id;
      }
    }
    setActiveId(current);
  }, [sections]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          computeActiveFromScroll();
        });
      }
    };

    const clearLockOnUserInput = () => {
      lockRef.current = null;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("wheel", clearLockOnUserInput, { passive: true });
    window.addEventListener("touchstart", clearLockOnUserInput, { passive: true });
    const initialFrame = window.requestAnimationFrame(computeActiveFromScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", clearLockOnUserInput);
      window.removeEventListener("touchstart", clearLockOnUserInput);
      window.cancelAnimationFrame(initialFrame);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [computeActiveFromScroll]);

  const scrollToSection = useCallback(
    (id: string, behavior: ScrollBehavior) => {
      if (typeof window === "undefined") return;
      const targetY = computeTargetY(id);
      lockRef.current = {
        id,
        targetY,
        until: Date.now() + (behavior === "smooth" ? 2000 : 250),
      };
      setActiveId(id);
      window.scrollTo({ top: targetY, behavior });
    },
    [computeTargetY],
  );

  // Sync deep links and browser back/forward history reliably without fighting scrollRestoration
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const syncFromLocation = () => {
      const rawHash = window.location.hash.replace(/^#/, "");
      const targetId = rawHash || sections[0]?.id || "hero";
      const isKnown =
        targetId === "github" || sections.some((s) => s.id === targetId);
      if (!isKnown) return;
      scrollToSection(targetId, "instant");
    };

    const initialTimer = window.requestAnimationFrame(() => {
      if (window.location.hash) {
        syncFromLocation();
      }
    });

    const onPopOrHash = () => {
      window.requestAnimationFrame(syncFromLocation);
    };
    window.addEventListener("hashchange", onPopOrHash);
    window.addEventListener("popstate", onPopOrHash);

    return () => {
      window.history.scrollRestoration = prevRestoration;
      window.cancelAnimationFrame(initialTimer);
      window.removeEventListener("hashchange", onPopOrHash);
      window.removeEventListener("popstate", onPopOrHash);
    };
  }, [scrollToSection, sections]);

  const navigateTo = useCallback(
    (id: string) => {
      if (typeof window === "undefined") return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollToSection(id, reduced ? "instant" : "smooth");

      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`);
      }
    },
    [scrollToSection],
  );

  return { activeId, navigateTo };
}
