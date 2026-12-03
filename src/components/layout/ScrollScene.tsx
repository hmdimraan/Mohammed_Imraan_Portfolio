"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  className?: string;
}

/**
 * Triggers `.is-scene-active` once a section enters the viewport in Scroll View.
 */
export function ScrollScene({ children, className = "" }: ScrollSceneProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.03, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${visible ? "is-scene-active" : ""} ${className}`}>
      {children}
    </div>
  );
}
