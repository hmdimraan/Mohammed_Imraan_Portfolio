"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";

interface HeroSectionProps {
  onViewProjects: () => void;
  onContact: () => void;
}

export function HeroSection({ onViewProjects, onContact }: HeroSectionProps) {
  const verifiedSocials = PROFILE_DATA.socials.filter(
    (social): social is { id: "linkedin" | "github" | "leetcode"; label: string; url: string } =>
      Boolean(social.url),
  );

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Integrated Cinematic Portrait — no passport frame, dark burgundy/black studio lighting */}
        <div className="portrait-emerge order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative flex w-full max-w-[300px] items-end justify-center sm:max-w-[350px] lg:max-w-[405px]">
            {/* Dark black-to-burgundy atmospheric backdrop behind the subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(ellipse_74%_72%_at_50%_46%,rgba(116,24,20,0.46)_0%,rgba(34,10,11,0.38)_48%,transparent_76%)] blur-xl"
            />

            {/* Subtle breathing warm orange/red rim light behind hair and shoulders */}
            <div
              aria-hidden="true"
              className="ember-aura pointer-events-none absolute inset-x-4 top-2 bottom-10 rounded-full bg-[radial-gradient(circle_at_50%_38%,rgba(249,115,22,0.28)_0%,rgba(194,48,32,0.16)_44%,transparent_72%)] blur-2xl"
            />

            {/* Soft ambient floor shadow beneath shoulders/torso */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 -bottom-3 h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.88)_0%,transparent_74%)] blur-md"
            />

            <div className="relative aspect-[784/1024] w-full">
              <picture className="block h-full w-full">
                <Image
                  src={PROFILE_DATA.profileImage.src}
                  alt={PROFILE_DATA.profileImage.alt}
                  width={PROFILE_DATA.profileImage.width}
                  height={PROFILE_DATA.profileImage.height}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 405px, (min-width: 640px) 350px, 300px"
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_-3px_14px_rgba(249,115,22,0.22)] drop-shadow-[0_20px_32px_rgba(0,0,0,0.92)]"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Hero Copy & CTAs */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div
            style={{ "--stagger": 0 } as CSSProperties}
            className="scene-reveal mb-4 flex items-center gap-3 border-l-2 border-[#C8382B] pl-3"
          >
            <span className="font-mono text-xs font-semibold tracking-widest text-[#FF8C52]">
              01
            </span>
            <span className="font-ui text-xs font-normal tracking-[0.34em] text-[#D8B183] uppercase">
              B.Tech CSE · {PROFILE_DATA.institutionShort}
            </span>
          </div>

          <h1
            id="hero-heading"
            style={{ "--stagger": 1 } as CSSProperties}
            className="mask-reveal font-display text-4xl tracking-wide text-[#F4EDE4] uppercase sm:text-6xl lg:text-[4.3rem] lg:leading-[0.98]"
          >
            <span className="block">{PROFILE_DATA.name}</span>
          </h1>

          <p
            style={{ "--stagger": 2 } as CSSProperties}
            className="scene-reveal mt-4 max-w-2xl text-base font-semibold leading-snug text-[#FFB488] sm:text-xl"
          >
            {PROFILE_DATA.roleTitle}
          </p>

          <p
            style={{ "--stagger": 3 } as CSSProperties}
            className="scene-reveal mt-3 max-w-2xl text-sm leading-relaxed text-[#A89A90] sm:text-base"
          >
            {PROFILE_DATA.summary}
          </p>

          {/* Primary Actions */}
          <div
            style={{ "--stagger": 4 } as CSSProperties}
            className="scene-reveal mt-6 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onViewProjects}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(249,115,22,0.75)] transition-all duration-200 hover:bg-[#EA580C] hover:shadow-[0_16px_36px_-10px_rgba(249,115,22,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onContact}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-5 py-2.5 text-sm font-semibold text-[#F4EDE4] transition-all duration-200 hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <Mail className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span>Contact</span>
            </button>

            <ResumeDownloadButton
              resumePdfUrl={PROFILE_DATA.resumePdfUrl}
              resumeFileName={PROFILE_DATA.resumeFileName}
              variant="secondary"
            />
          </div>

          {verifiedSocials.length > 0 ? (
            <div
              style={{ "--stagger": 5 } as CSSProperties}
              className="scene-reveal mt-4 flex flex-wrap items-center gap-2"
            >
              {verifiedSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs font-normal tracking-[0.18em] text-[#D9CFC6] uppercase transition-colors hover:border-[#F97316]/60 hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}

          {/* Quick Proof Strip */}
          <div
            style={{ "--stagger": 6 } as CSSProperties}
            className="scene-reveal mt-7 grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {PROFILE_DATA.quickProof.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#FF9650]/18 bg-gradient-to-br from-[#191210]/95 to-[#0D0A09]/95 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,190,140,0.06)]"
              >
                <p className="font-mono text-lg font-bold text-[#FF8C52] sm:text-xl">
                  {item.value}
                </p>
                <p className="font-ui mt-0.5 text-[11px] tracking-[0.2em] text-[#A89A90] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
