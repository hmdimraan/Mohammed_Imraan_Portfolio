import type { CSSProperties, ReactNode } from "react";

interface SectionContainerProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  slideNumber?: string;
  children: ReactNode;
  className?: string;
}

export function SectionContainer({
  id,
  eyebrow,
  title,
  subtitle,
  slideNumber,
  children,
  className = "",
}: SectionContainerProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-26 ${className}`}
    >
      {/* Subtle architectural section index */}
      {slideNumber ? (
        <span
          aria-hidden="true"
          className="font-display pointer-events-none absolute top-10 right-5 select-none text-[5.5rem] leading-none text-white/[0.024] sm:right-8 sm:text-[8.5rem] lg:right-12 lg:text-[11rem]"
        >
          {slideNumber}
        </span>
      ) : null}

      <header
        style={{ "--stagger": 0 } as CSSProperties}
        className="reveal-up relative mb-10 sm:mb-12"
      >
        <div className="mb-3 flex items-center gap-3">
          {slideNumber ? (
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#F97316]">
              {slideNumber}
            </span>
          ) : null}
          <span className="h-px w-6 bg-[#8B1E3F]" aria-hidden="true" />
          <span className="font-ui text-xs font-normal tracking-[0.34em] text-[#A19FA8] uppercase">
            {eyebrow}
          </span>
        </div>

        <h2
          id={`${id}-heading`}
          className="font-display max-w-4xl text-4xl leading-[0.98] tracking-wide text-[#F5F0EB] uppercase sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>

        {subtitle ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A19FA8] sm:text-base">
            {subtitle}
          </p>
        ) : null}

        <div
          aria-hidden="true"
          className="reveal-rule rule-ember-crimson mt-6 h-px w-full max-w-2xl opacity-75"
        />
      </header>

      <div style={{ "--stagger": 1 } as CSSProperties} className="reveal-up relative">
        {children}
      </div>
    </section>
  );
}
