"use client";

import { PORTFOLIO_SLIDES } from "@/data/slides";
import { useSlideNavigation } from "@/hooks/useSlideNavigation";
import { SlideDeck } from "@/components/layout/SlideDeck";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioApp() {
  const {
    activeIndex,
    exitingIndex,
    transitionId,
    viewMode,
    setViewMode,
    goToSlide,
    goToSlideById,
    goNext,
    goPrev,
    completeTransition,
    hasPrev,
    hasNext,
  } = useSlideNavigation({ slides: PORTFOLIO_SLIDES });

  const handleToggleViewMode = () => {
    setViewMode((prev) => (prev === "slide" ? "scroll" : "slide"));
  };

  const slides = [
    <HeroSection
      key="hero"
      onViewProjects={() => goToSlideById("projects")}
      onContact={() => goToSlideById("contact")}
    />,
    <AboutSection key="about" />,
    <EducationSection key="education" />,
    <ExperienceSection key="experience" />,
    <ProjectsSection key="projects" />,
    <SkillsSection key="skills" />,
    <LeadershipSection key="leadership" />,
    <AchievementsSection key="achievements" />,
    <ContactSection key="contact" onBackToIntro={() => goToSlide(0)} />,
  ];

  return (
    <SlideDeck
      slides={PORTFOLIO_SLIDES}
      activeIndex={activeIndex}
      exitingIndex={exitingIndex}
      transitionId={transitionId}
      viewMode={viewMode}
      hasPrev={hasPrev}
      hasNext={hasNext}
      onSelectSlide={goToSlide}
      onPrev={goPrev}
      onNext={goNext}
      onToggleViewMode={handleToggleViewMode}
      onTransitionComplete={completeTransition}
      renderSlides={slides}
    />
  );
}
