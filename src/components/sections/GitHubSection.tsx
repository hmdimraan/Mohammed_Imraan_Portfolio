"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, GitBranch, GitFork, Star } from "lucide-react";
import {
  FEATURED_REPO_NAMES,
  VERIFIED_GITHUB_FALLBACK,
  type GitHubRepoItem,
  type GitHubRepositoriesSnapshot,
} from "@/data/github";
import { SectionContainer } from "@/components/ui/SectionContainer";

const LANGUAGE_DOT_COLORS: Record<string, string> = {
  TypeScript: "bg-[#3178C6]",
  JavaScript: "bg-[#F7DF1E]",
  "C#": "bg-[#9B4F96]",
  Python: "bg-[#3776AB]",
  "C++": "bg-[#00599C]",
  CSS: "bg-[#F97316]",
  HTML: "bg-[#E34F26]",
};

export function GitHubSection() {
  const [snapshot, setSnapshot] = useState<GitHubRepositoriesSnapshot>(
    VERIFIED_GITHUB_FALLBACK,
  );
  const [viewFilter, setViewFilter] = useState<"featured" | "all">("featured");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("/api/github", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepositoriesSnapshot | null) => {
        if (active && data && Array.isArray(data.repositories) && data.repositories.length > 0) {
          setSnapshot(data);
        }
      })
      .catch(() => {
        // Retain verified fallback silently
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const featuredRepos = useMemo(() => {
    const byName = new Map(snapshot.repositories.map((repo) => [repo.name, repo]));
    const selected: GitHubRepoItem[] = [];

    for (const name of FEATURED_REPO_NAMES) {
      const match = byName.get(name);
      if (match) {
        selected.push(match);
      }
    }

    return selected.length > 0 ? selected : snapshot.repositories.slice(0, 6);
  }, [snapshot.repositories]);

  const displayedRepos = viewFilter === "all" ? snapshot.repositories : featuredRepos;

  return (
    <SectionContainer
      id="github"
      slideNumber="05B"
      eyebrow="Open Source & GitHub"
      title="GitHub Repositories"
      subtitle="Selected open-source systems, backend APIs, and full-stack repositories from github.com/hmdimraan."
    >
      <div className="space-y-6">
        {/* Repository Filter Bar + Profile Link */}
        <div
          style={{ "--stagger": 1 } as CSSProperties}
          className="reveal-up flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#25232B] bg-[#0B0A0F]/90 px-4 py-3 sm:px-5"
        >
          <div
            role="tablist"
            aria-label="Filter public GitHub repositories"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: "featured", label: `Featured Repos (${featuredRepos.length})` },
                { id: "all", label: `All Public (${snapshot.repositories.length})` },
              ] as const
            ).map((tab) => {
              const isSelected = viewFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setViewFilter(tab.id)}
                  className={`font-ui cursor-pointer rounded-lg border px-3 py-1.5 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isSelected
                      ? "border-[#F97316] bg-[#F97316] font-medium text-[#060506]"
                      : "border-[#25232B] bg-[#0D0C11] text-[#A19FA8] hover:border-[#3D3847] hover:text-[#F5F0EB]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={snapshot.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Mohammed Imraan GitHub profile in a new tab"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#25232B] bg-[#110F16] px-3.5 py-1.5 text-xs font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <GitBranch className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            <span>github.com/hmdimraan</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          </a>
        </div>

        {/* Public Repositories Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {displayedRepos.map((repo) => (
            <article
              key={repo.name}
              className="group flex flex-col justify-between rounded-xl border border-[#25232B] bg-[#0B0A0F]/90 p-5 transition-colors hover:border-[#F97316]/50"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all font-mono text-sm font-semibold text-[#F5F0EB] transition-colors group-hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#F97316]"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#A19FA8]">
                  {repo.description ?? "Public engineering repository on GitHub."}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#25232B]/80 pt-3">
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#A19FA8]">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          LANGUAGE_DOT_COLORS[repo.language] ?? "bg-[#A19FA8]"
                        }`}
                      />
                      <span>{repo.language}</span>
                    </span>
                  ) : (
                    <span className="text-[#76747E]">Multi-stack</span>
                  )}
                </div>

                {(repo.stars > 0 || repo.forks > 0) && (
                  <div className="flex items-center gap-3 font-mono text-[11px] text-[#76747E]">
                    {repo.stars > 0 && (
                      <span className="inline-flex items-center gap-1" title="Stars">
                        <Star className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        <span>{repo.stars}</span>
                      </span>
                    )}
                    {repo.forks > 0 && (
                      <span className="inline-flex items-center gap-1" title="Forks">
                        <GitFork className="h-3 w-3 text-[#A19FA8]" aria-hidden="true" />
                        <span>{repo.forks}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
