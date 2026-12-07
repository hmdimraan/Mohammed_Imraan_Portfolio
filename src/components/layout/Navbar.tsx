"use client";

import { useEffect, useState } from "react";
import { Briefcase, Download, Mail, Menu, X } from "lucide-react";
import type { SlideDefinition } from "@/types/portfolio";
import { PROFILE_DATA } from "@/data/profile";

interface NavbarProps {
  sections: SlideDefinition[];
  activeId: string;
  onNavigate: (id: string) => void;
  onOpenRecruiterMode?: () => void;
}

export function Navbar({ sections, activeId, onNavigate, onOpenRecruiterMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === activeId),
  );
  const progressPercent = ((activeIndex + 1) / Math.max(sections.length, 1)) * 100;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const wasDrawerOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    if (wasDrawerOpen && typeof window !== "undefined") {
      window.requestAnimationFrame(() => onNavigate(id));
    } else {
      onNavigate(id);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#25232B] bg-[#08080B]/88 backdrop-blur-xl">
        {/* Top scroll-chapter hairline indicator */}
        <div className="h-[2px] w-full bg-[#25232B]/45" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-[#8B1E3F] via-[#F97316] to-[#FDBA74] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
          {/* Identity Mark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "hero")}
            className="group flex shrink-0 items-center gap-3 rounded-lg py-1 pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <span className="font-display relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#F97316]/45 bg-[#0E0D12] text-base tracking-wider text-[#F5F0EB] transition-colors group-hover:border-[#F97316]">
              {PROFILE_DATA.initials}
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#F97316]"
              />
            </span>
            <span className="hidden shrink-0 flex-col whitespace-nowrap sm:flex">
              <span className="font-ui text-xs font-medium tracking-[0.2em] text-[#F5F0EB] uppercase">
                {PROFILE_DATA.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#76747E] uppercase">
                {PROFILE_DATA.institutionShort}
              </span>
            </span>
          </a>

          {/* Primary Desktop Section Links */}
          <nav aria-label="Portfolio sections" className="hidden items-center gap-0.5 xl:flex">
            {sections.map((section) => {
              const isActive = section.id === activeId;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => handleLinkClick(e, section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`font-ui relative whitespace-nowrap rounded-md px-2 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isActive
                      ? "text-[#F5F0EB]"
                      : "text-[#8A8894] hover:text-[#F5F0EB]"
                  }`}
                >
                  <span>{section.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 bottom-0.5 left-2 h-px bg-[#F97316]"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Recruiter Mode + Resume + Contact + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            {onOpenRecruiterMode ? (
              <button
                type="button"
                onClick={onOpenRecruiterMode}
                className="font-ui hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#F97316]/45 bg-[#F97316]/12 px-2.5 py-1.5 text-[11px] tracking-[0.14em] text-[#FDBA74] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/20 hover:text-[#F5F0EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] md:inline-flex"
              >
                <Briefcase className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>Recruiter Mode</span>
              </button>
            ) : null}

            {PROFILE_DATA.resumePdfUrl ? (
              <a
                href={PROFILE_DATA.resumePdfUrl}
                download={PROFILE_DATA.resumeFileName}
                className="font-ui hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#25232B] bg-[#110F16] px-3 py-1.5 text-xs tracking-[0.16em] text-[#F5F0EB] uppercase transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : null}

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "contact")}
              className="font-ui hidden items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F97316] px-3 py-1.5 text-xs font-medium tracking-[0.16em] text-[#060506] uppercase transition-colors hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-section-nav"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#25232B] bg-[#110F16] text-[#F5F0EB] transition-colors hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] xl:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed out-of-flow Mobile & Tablet Drawer (prevents scroll offset layout shifts) */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-section-nav"
          aria-label="Mobile portfolio sections"
          className="fixed inset-x-0 top-[66px] z-40 max-h-[calc(100dvh-66px)] overflow-y-auto border-b border-[#25232B] bg-[#060506]/97 px-4 py-4 shadow-2xl backdrop-blur-xl xl:hidden"
        >
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-1.5 sm:grid-cols-3">
            {sections.map((section) => {
              const isActive = section.id === activeId;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => handleLinkClick(e, section.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isActive
                      ? "border-[#F97316]/50 bg-[#F97316]/10 text-[#F5F0EB]"
                      : "border-[#25232B]/70 bg-[#0D0C11] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#F97316]">{section.number}</span>
                  <span className="truncate">{section.title}</span>
                </a>
              );
            })}
          </div>

          {(PROFILE_DATA.resumePdfUrl || onOpenRecruiterMode) ? (
            <div className="mx-auto mt-3 flex max-w-3xl flex-wrap gap-2 border-t border-[#25232B] pt-3 md:hidden">
              {onOpenRecruiterMode ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRecruiterMode();
                  }}
                  className="font-ui inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#F97316]/50 bg-[#F97316]/12 px-3 py-2.5 text-xs tracking-[0.16em] text-[#FDBA74] uppercase"
                >
                  <Briefcase className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>Recruiter Mode</span>
                </button>
              ) : null}

              {PROFILE_DATA.resumePdfUrl ? (
                <a
                  href={PROFILE_DATA.resumePdfUrl}
                  download={PROFILE_DATA.resumeFileName}
                  className="font-ui inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-3 py-2.5 text-xs tracking-[0.16em] text-[#F5F0EB] uppercase sm:hidden"
                >
                  <Download className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}
