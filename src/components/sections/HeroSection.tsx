"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDownRight, ArrowRight, Briefcase, ExternalLink, Mail } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { MagneticAction } from "@/components/ui/MagneticAction";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onOpenRecruiterMode?: () => void;
}

export function HeroSection({ onNavigate, onOpenRecruiterMode }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const auraParallaxRef = useRef<HTMLDivElement | null>(null);

  const verifiedSocials = PROFILE_DATA.socials.filter(
    (social): social is { id: "linkedin" | "github" | "leetcode"; label: string; url: string } =>
      Boolean(social.url),
  );

  // Subtle GPU-only vertical parallax on atmospheric studio lighting during initial scroll
  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const el = auraParallaxRef.current;
      if (!el) return;
      const clampedY = Math.min(window.scrollY, 640);
      el.style.transform = `translate3d(0, ${(clampedY * 0.08).toFixed(1)}px, 0)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const nameTokens = PROFILE_DATA.name.split(" ");
  const firstLine = nameTokens[0] ?? PROFILE_DATA.name;
  const secondLine = nameTokens.slice(1).join(" ");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[calc(100dvh-4.25rem)] w-full max-w-7xl scroll-mt-20 flex-col justify-between px-5 pt-4 pb-24 sm:px-8 sm:pt-6 sm:pb-24 lg:px-12 lg:pt-5 lg:pb-10"
    >
      <div className="grid flex-1 grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-6">
        {/* Left: Editorial Display Typography & Primary Actions */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div
            style={{ "--stagger": 0 } as CSSProperties}
            className="reveal-up mb-3 flex flex-wrap items-center gap-3 sm:mb-4"
          >
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#F97316]">
              01
            </span>
            <span className="h-px w-6 bg-[#8B1E3F]" aria-hidden="true" />
            <span className="font-ui text-xs tracking-[0.34em] text-[#A19FA8] uppercase">
              Full-Stack &amp; AI Developer · {PROFILE_DATA.institutionShort}
            </span>
          </div>

          <h1
            id="hero-heading"
            style={{ "--stagger": 1 } as CSSProperties}
            className="reveal-clip font-display text-[3.1rem] leading-[0.92] tracking-[0.02em] text-[#F5F0EB] uppercase sm:text-[4.4rem] lg:text-[4.8rem] xl:text-[5.4rem]"
          >
            <span className="block">{firstLine}</span>
            {secondLine ? (
              <span className="block text-[#F5F0EB]/92">{secondLine}</span>
            ) : null}
          </h1>

          <p
            style={{ "--stagger": 2 } as CSSProperties}
            className="reveal-up mt-3 max-w-xl text-sm font-medium leading-snug text-[#FDBA74] sm:mt-4 sm:text-lg"
          >
            {PROFILE_DATA.roleTitle}
          </p>

          <p
            style={{ "--stagger": 3 } as CSSProperties}
            className="reveal-up mt-2.5 max-w-xl text-xs leading-relaxed text-[#A19FA8] sm:mt-3 sm:text-[15px]"
          >
            {PROFILE_DATA.summary}
          </p>

          {/* Primary Action Bar */}
          <div
            style={{ "--stagger": 4 } as CSSProperties}
            className="reveal-up mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3"
          >
            <MagneticAction>
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold tracking-tight text-[#060506] shadow-[0_14px_34px_-12px_rgba(249,115,22,0.8)] transition-colors hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </MagneticAction>

            {onOpenRecruiterMode ? (
              <button
                type="button"
                onClick={onOpenRecruiterMode}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#F97316]/55 bg-[#F97316]/12 px-4 py-2.5 text-sm font-semibold text-[#FDBA74] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/20 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <Briefcase className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                <span>Recruiter Mode</span>
              </button>
            ) : null}

            <ResumeDownloadButton
              resumePdfUrl={PROFILE_DATA.resumePdfUrl}
              resumeFileName={PROFILE_DATA.resumeFileName}
              variant="secondary"
            />

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#25232B] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/60 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <Mail className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span>Contact</span>
            </button>
          </div>

          {/* Minimal Social Links */}
          {verifiedSocials.length > 0 ? (
            <div
              style={{ "--stagger": 5 } as CSSProperties}
              className="reveal-up mt-6 flex flex-wrap items-center gap-5"
            >
              {verifiedSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-xs tracking-[0.22em] text-[#A19FA8] uppercase transition-colors hover:border-[#F97316] hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span>{social.label}</span>
                  <ExternalLink
                    className="h-3 w-3 text-[#76747E] transition-colors group-hover:text-[#F97316]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Existing Portrait Staged with Studio Crimson/Ember Depth */}
        <div className="reveal-portrait order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative flex w-full max-w-[185px] items-end justify-center sm:max-w-[260px] lg:max-w-[370px] xl:max-w-[420px]">
            {/* Minimalist architectural corner brackets */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 right-0 h-6 w-6 border-t border-r border-[#F97316]/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-0 h-6 w-6 border-b border-l border-[#8B1E3F]/55"
            />

            {/* Parallax studio lighting field behind portrait (portrait itself stays untouched & unclipped) */}
            <div
              ref={auraParallaxRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute -inset-6 rounded-full bg-[radial-gradient(ellipse_74%_72%_at_50%_46%,rgba(139,30,63,0.42)_0%,rgba(28,10,18,0.34)_48%,transparent_76%)] blur-2xl" />
              <div className="aura-pulse absolute inset-x-4 top-4 bottom-12 rounded-full bg-[radial-gradient(circle_at_50%_38%,rgba(249,115,22,0.26)_0%,rgba(139,30,63,0.16)_46%,transparent_72%)] blur-2xl" />
            </div>

            {/* Subtle grounding horizon rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-[#25232B] to-transparent"
            />

            <div className="relative aspect-[784/1024] w-full">
              <Image
                src={PROFILE_DATA.profileImage.src}
                alt={PROFILE_DATA.profileImage.alt}
                width={PROFILE_DATA.profileImage.width}
                height={PROFILE_DATA.profileImage.height}
                priority
                sizes="(min-width: 1024px) 430px, (min-width: 640px) 360px, 300px"
                className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.9)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip + Scroll Indicator (leaves lower-right dock clear for Byte) */}
      <div
        style={{ "--stagger": 6 } as CSSProperties}
        className="reveal-up mt-5 flex flex-col justify-between gap-4 border-t border-[#25232B] pt-4 sm:mt-6 sm:pr-16 lg:mt-4 lg:flex-row lg:items-center lg:pr-64"
      >
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#25232B]">
          {PROFILE_DATA.quickProof.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? "sm:pr-6" : "sm:px-6"}
            >
              <dt className="font-ui whitespace-nowrap text-[11px] tracking-[0.22em] text-[#76747E] uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 whitespace-nowrap font-mono text-lg font-semibold text-[#F5F0EB] sm:text-xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={() => onNavigate("about")}
          aria-label="Scroll to About section"
          className="group inline-flex shrink-0 cursor-pointer items-center gap-3 self-start whitespace-nowrap rounded-md py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] lg:self-auto"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-4 justify-center overflow-hidden rounded-full border border-[#25232B] bg-[#0D0C11]"
          >
            <span className="scroll-tick h-2.5 w-0.5 rounded-full bg-[#F97316]" />
          </span>
          <span className="font-ui text-[11px] tracking-[0.26em] text-[#A19FA8] uppercase transition-colors group-hover:text-[#F5F0EB]">
            Scroll to explore
          </span>
          <ArrowDownRight
            className="h-3.5 w-3.5 text-[#F97316] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
