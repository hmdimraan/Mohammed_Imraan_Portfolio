"use client";

import { useState } from "react";
import { PORTFOLIO_SLIDES } from "@/data/slides";
import { type NavigationShortcut } from "@/data/byteKnowledgeBase";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Navbar } from "@/components/layout/Navbar";
import { SectionTelemetry } from "@/components/layout/SectionTelemetry";
import { ScrollScene } from "@/components/layout/ScrollScene";
import { MotionSpotlight } from "@/components/layout/MotionSpotlight";
import { TechnicalUniverse } from "@/components/layout/TechnicalUniverse";
import { ByteCompanion } from "@/components/layout/ByteCompanion";
import { RecruiterModeModal } from "@/components/recruiter/RecruiterModeModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import {
  ProjectsSection,
  type RequestedProjectAction,
} from "@/components/sections/ProjectsSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioApp() {
  const { activeId, navigateTo } = useActiveSection(PORTFOLIO_SLIDES);
  const [requestedProject, setRequestedProject] = useState<RequestedProjectAction | null>(null);
  const [recruiterModeOpen, setRecruiterModeOpen] = useState(false);
  const [byteOpenNonce, setByteOpenNonce] = useState(0);

  const handleShortcutNavigate = (shortcut: NavigationShortcut) => {
    if (shortcut.projectId) {
      setRequestedProject({
        projectId: shortcut.projectId,
        openCaseStudy: shortcut.openCaseStudy,
        nonce: Date.now(),
      });
      return;
    }
    navigateTo(shortcut.sectionId);
  };

  return (
    <div className="studio-canvas relative min-h-dvh">
      {/* Keyboard skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#F97316] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#060506]"
      >
        Skip to content
      </a>

      {/* Continuous Scroll-Reactive Technical Universe + Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none fixed inset-0 z-0 opacity-45"
      />
      <TechnicalUniverse activeId={activeId} />
      <div
        aria-hidden="true"
        className="studio-grain pointer-events-none fixed inset-0 z-[2] opacity-[0.035] mix-blend-overlay"
      />
      <div
        aria-hidden="true"
        className="studio-vignette pointer-events-none fixed inset-0 z-[2]"
      />
      <MotionSpotlight />

      <Navbar
        sections={PORTFOLIO_SLIDES}
        activeId={activeId}
        onNavigate={navigateTo}
        onOpenRecruiterMode={() => setRecruiterModeOpen(true)}
      />

      <SectionTelemetry
        sections={PORTFOLIO_SLIDES}
        activeId={activeId}
        onNavigate={navigateTo}
      />

      <ByteCompanion
        activeId={activeId}
        onNavigate={navigateTo}
        onShortcutNavigate={handleShortcutNavigate}
        externalOpenNonce={byteOpenNonce}
      />

      <RecruiterModeModal
        open={recruiterModeOpen}
        onClose={() => setRecruiterModeOpen(false)}
        onNavigateShortcut={handleShortcutNavigate}
        onAskByte={() => setByteOpenNonce((prev) => prev + 1)}
      />

      <main id="main-content" className="relative z-10">
        <ScrollScene immediate>
          <HeroSection
            onNavigate={navigateTo}
            onOpenRecruiterMode={() => setRecruiterModeOpen(true)}
          />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <AboutSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <EducationSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <ExperienceSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <ProjectsSection requestedProject={requestedProject} />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <GitHubSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <SkillsSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <LeadershipSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <AchievementsSection />
        </ScrollScene>

        <ScrollScene className="border-t border-[#25232B]/70">
          <ContactSection onBackToTop={() => navigateTo("hero")} />
        </ScrollScene>
      </main>
    </div>
  );
}
