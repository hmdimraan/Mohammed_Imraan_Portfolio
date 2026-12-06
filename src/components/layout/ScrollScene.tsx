"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Triggers `.is-revealed` when a section enters the viewport.
 * Above-the-fold hero uses `immediate` so initial paint is never delayed.
 */
export function ScrollScene({ children, className = "", immediate = false }: ScrollSceneProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div ref={ref} className={`${revealed ? "is-revealed" : ""} ${className}`}>
      {children}
    </div>
  );
}
