"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { Footer } from "@/components/layout/Footer";

interface ContactSectionProps {
  onBackToIntro: () => void;
}

export function ContactSection({ onBackToIntro }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const verifiedSocials = PROFILE_DATA.socials.filter(
    (social): social is { id: "linkedin" | "github" | "leetcode"; label: string; url: string } =>
      Boolean(social.url),
  );

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE_DATA.email,
  )}`;
  const mailtoUrl = `mailto:${PROFILE_DATA.email}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionContainer
      id="contact"
      slideNumber="09"
      eyebrow="Contact"
      title="Let's Connect"
      subtitle="Open to full-stack engineering, backend/cloud, and applied AI opportunities."
    >
      <Card highlighted className="relative overflow-hidden p-6 sm:p-8">
        {/* Subtle ember backlight inside closing scene card */}
        <div
          aria-hidden="true"
          className="ember-aura pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.22),rgba(200,56,43,0.12)_45%,transparent_70%)] blur-2xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-ui text-xs font-normal tracking-[0.3em] text-[#FF8C52] uppercase">
              Direct Email
            </p>
            <h3 className="mt-1.5 break-all font-mono text-lg font-bold text-[#F4EDE4] sm:text-2xl">
              <a
                href={mailtoUrl}
                className="rounded-md transition-colors hover:text-[#FFB488] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                {PROFILE_DATA.email}
              </a>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A89A90]">
              Reach out directly by email for software engineering internships, full-stack projects,
              or technical collaborations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send email via Gmail in a new tab"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(249,115,22,0.75)] transition-colors hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-4 py-2.5 text-sm font-semibold text-[#F4EDE4] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <ResumeDownloadButton
                resumePdfUrl={PROFILE_DATA.resumePdfUrl}
                resumeFileName={PROFILE_DATA.resumeFileName}
                variant="secondary"
              />
            </div>

            <p className="mt-3 text-xs text-[#8D8078]">
              Opens Gmail compose in a new tab ·{" "}
              <a
                href={mailtoUrl}
                className="font-semibold text-[#FFB488] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                Use default mail app
              </a>
            </p>
          </div>

          <div className="rounded-2xl border border-[#FF9650]/20 bg-[#0A0808]/90 p-5 lg:col-span-5">
            <p className="font-ui text-xs font-normal tracking-[0.28em] text-[#FF8C52] uppercase">
              Profile &amp; Links
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#F4EDE4]">{PROFILE_DATA.name}</p>
            <p className="text-xs text-[#A89A90]">
              B.Tech Computer Science and Engineering · {PROFILE_DATA.institutionShort}
            </p>

            {verifiedSocials.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {verifiedSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#15100E] px-3.5 py-2 text-xs font-normal tracking-[0.18em] text-[#F4EDE4] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Card>

      <Footer onBackToTop={onBackToIntro} />
    </SectionContainer>
  );
}
