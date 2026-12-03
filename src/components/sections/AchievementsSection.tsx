import type { CSSProperties } from "react";
import { Award, ExternalLink, Trophy } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function AchievementsSection() {
  const { leetcode, certifications } = ACHIEVEMENTS_DATA;

  return (
    <SectionContainer
      id="achievements"
      slideNumber="08"
      eyebrow="Achievements & Certifications"
      title="Problem Solving & Verified Credentials"
      subtitle="Competitive programming consistency alongside technical assessments across AI/LLMs and full-stack engineering."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LeetCode Card */}
        <Card
          highlighted
          style={{ "--stagger": 1 } as CSSProperties}
          className="blur-focus-reveal flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#B3271D] text-white shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-ui text-xs font-normal tracking-[0.26em] text-[#FF8C52] uppercase">
                  Competitive Programming
                </p>
                <h3 className="text-lg font-extrabold text-[#F4EDE4]">LeetCode Profile</h3>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#0A0808] p-3.5">
                <p className="font-display text-3xl tracking-wider text-[#FF8C52]">
                  {leetcode.problemsSolved}
                </p>
                <p className="font-ui mt-1 text-[11px] tracking-[0.18em] text-[#A89A90] uppercase">
                  Problems ({leetcode.language})
                </p>
              </div>
              <div className="rounded-xl border border-[#F97316]/35 bg-[#F97316]/10 p-3.5">
                <p className="font-display text-3xl tracking-wider text-[#FFF3E8]">
                  {leetcode.contestRating}
                </p>
                <p className="font-ui mt-1 text-[11px] tracking-[0.18em] text-[#FFB488] uppercase">
                  Contest Rating
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A89A90]">{leetcode.summary}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
            {leetcode.topics.map((topic) => (
              <Badge key={topic} variant="outline" className="text-[11px]">
                {topic}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Certifications Column */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {certifications.map((group, idx) => (
            <Card
              key={group.provider}
              style={{ "--stagger": idx + 2 } as CSSProperties}
              className="blur-focus-reveal hover:border-[#FF5C2C]/55"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/12 text-[#FF8C52]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#F4EDE4]">{group.provider}</h3>
                    <p className="text-xs text-[#8D8078]">
                      {group.credentials.length} verified skill credential
                      {group.credentials.length === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>

                {group.verificationUrl ? (
                  <a
                    href={group.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#FF9650]/25 bg-[#15100E] px-3 py-1.5 text-xs font-semibold text-[#FFB488] transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.credentials.map((cred) => (
                  <Badge key={cred} variant="neutral">
                    {cred}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
