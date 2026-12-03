import type { CSSProperties, ReactNode } from "react";

interface SectionContainerProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  slideNumber?: string;
  children: ReactNode;
}

export function SectionContainer({
  id,
  eyebrow,
  title,
  subtitle,
  slideNumber,
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
    >
      {/* Giant faint editorial scene index in background */}
      {slideNumber ? (
        <span
          aria-hidden="true"
          className="font-display pointer-events-none absolute top-2 right-4 select-none text-[5.5rem] leading-none text-white/[0.03] sm:right-8 sm:text-[8rem] lg:text-[10rem]"
        >
          {slideNumber}
        </span>
      ) : null}

      <header
        style={{ "--stagger": 0 } as CSSProperties}
        className="scene-reveal relative mb-6 flex flex-col gap-2.5 sm:mb-8"
      >
        <div className="flex items-center gap-3 border-l-2 border-[#C8382B] pl-3">
          {slideNumber ? (
            <span className="font-mono text-xs font-semibold tracking-widest text-[#FF8C52]">
              {slideNumber}
            </span>
          ) : null}
          <span className="font-ui text-xs font-normal tracking-[0.34em] text-[#D8B183] uppercase">
            {eyebrow}
          </span>
        </div>

        <h2
          id={`${id}-heading`}
          className="font-display text-3xl tracking-wide text-[#F4EDE4] uppercase sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>

        {subtitle ? (
          <p className="max-w-3xl text-sm leading-relaxed text-[#A89A90] sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </header>

      <div style={{ "--stagger": 1 } as CSSProperties} className="scene-reveal relative">
        {children}
      </div>
    </section>
  );
}
