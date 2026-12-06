"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Award, Trophy } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { PROFILE_DATA } from "@/data/profile";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface CertificationGalleryItem {
  provider: string;
  title: string;
  verificationUrl: string | null;
}

export function AchievementsSection() {
  const { leetcode, certifications } = ACHIEVEMENTS_DATA;
  const leetcodeProfile = PROFILE_DATA.socials.find((s) => s.id === "leetcode")?.url ?? null;

  const [selectedProvider, setSelectedProvider] = useState<string>("All");

  const providers = ["All", ...certifications.map((group) => group.provider)];

  const galleryItems: CertificationGalleryItem[] = certifications.flatMap((group) =>
    group.credentials.map((credential) => ({
      provider: group.provider,
      title: credential,
      verificationUrl: group.verificationUrl,
    })),
  );

  const visibleCertificates =
    selectedProvider === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.provider === selectedProvider);

  return (
    <SectionContainer
      id="achievements"
      slideNumber="08"
      eyebrow="Achievements & Certifications"
      title="Competitive Programming & Credentials"
      subtitle="Algorithmic problem solving on LeetCode and technical certifications across AI/LLMs and full-stack engineering."
    >
      <div className="space-y-8">
        {/* LeetCode Achievement Spotlight */}
        <Card
          highlighted
          style={{ "--stagger": 1 } as CSSProperties}
          className="reveal-up p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#25232B] pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#F97316]/35 bg-[#F97316]/10 text-[#F97316]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                  Competitive Programming
                </p>
                <h3 className="text-lg font-bold text-[#F5F0EB]">LeetCode Achievements</h3>
              </div>
            </div>

            {leetcodeProfile ? (
              <a
                href={leetcodeProfile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LeetCode profile in new tab"
                className="inline-flex items-center gap-1.5 self-start rounded-md border border-[#25232B] bg-[#08080B] px-3.5 py-1.5 font-mono text-xs text-[#F5F0EB] transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] sm:self-auto"
              >
                <span>LeetCode Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <dl className="grid grid-cols-2 gap-4 border-b border-[#25232B] pb-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
              <div>
                <dd className="font-display text-4xl tracking-wide text-[#F97316] sm:text-5xl">
                  {leetcode.problemsSolved}
                </dd>
                <dt className="font-ui mt-1 text-xs tracking-[0.2em] text-[#A19FA8] uppercase">
                  Problems ({leetcode.language})
                </dt>
              </div>
              <div>
                <dd className="font-display text-4xl tracking-wide text-[#F5F0EB] sm:text-5xl">
                  {leetcode.contestRating}
                </dd>
                <dt className="font-ui mt-1 text-xs tracking-[0.2em] text-[#FDBA74] uppercase">
                  Contest Rating
                </dt>
              </div>
            </dl>

            <div className="lg:col-span-7 lg:pl-2">
              <p className="text-sm leading-relaxed text-[#A19FA8]">{leetcode.summary}</p>

              <div className="mt-4">
                <p className="font-ui mb-2.5 text-[11px] tracking-[0.22em] text-[#76747E] uppercase">
                  Algorithmic Coverage
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {leetcode.topics.map((topic) => (
                    <Badge key={topic} variant="outline">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Interactive Certification Gallery */}
        <Card style={{ "--stagger": 2 } as CSSProperties} className="reveal-up p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#25232B] pb-5 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#25232B] bg-[#141219] text-[#F97316]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-ui text-xs tracking-[0.26em] text-[#F97316] uppercase">
                  Certification Gallery
                </p>
                <h3 className="text-lg font-bold text-[#F5F0EB]">
                  Technical Certifications ({visibleCertificates.length})
                </h3>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Filter certifications by provider"
              className="flex flex-wrap items-center gap-2"
            >
              {providers.map((provider) => {
                const isSelected = selectedProvider === provider;
                const count =
                  provider === "All"
                    ? galleryItems.length
                    : galleryItems.filter((item) => item.provider === provider).length;
                return (
                  <button
                    key={provider}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedProvider(provider)}
                    className={`font-ui cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs tracking-[0.18em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                      isSelected
                        ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
                        : "border-[#25232B] bg-[#08080B] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
                    }`}
                  >
                    {provider} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCertificates.map((cert) => (
              <div
                key={`${cert.provider}-${cert.title}`}
                className="flex flex-col justify-between rounded-lg border border-[#25232B] bg-[#08080B]/90 p-4 transition-colors hover:border-[#3D3847]"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F97316] uppercase">
                    {cert.provider}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#F5F0EB]">{cert.title}</p>
                </div>

                {cert.verificationUrl ? (
                  <div className="mt-3 border-t border-[#25232B]/70 pt-2.5">
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#FDBA74] hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </SectionContainer>
  );
}
