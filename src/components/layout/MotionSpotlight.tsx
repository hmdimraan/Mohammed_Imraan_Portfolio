"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Subtle desktop cursor ambient spotlight using GPU translate3d only.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function MotionSpotlight() {
  const reducedMotion = useReducedMotion();
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glowEl = glowRef.current;
    if (!glowEl) return;

    let rafId = 0;
    let nextX = -999;
    let nextY = -999;

    const commitPosition = () => {
      rafId = 0;
      glowEl.style.transform = `translate3d(${nextX - 240}px, ${nextY - 240}px, 0)`;
      glowEl.style.opacity = "1";
    };

    const handlePointerMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const handlePointerLeave = () => {
      glowEl.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[2] hidden h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(249, 115, 22, 0.065) 0%, rgba(139, 30, 63, 0.035) 36%, transparent 68%)",
      }}
    />
  );
}
