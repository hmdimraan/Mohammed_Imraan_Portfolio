import {
  GITHUB_PROFILE_URL,
  VERIFIED_GITHUB_FALLBACK,
  type GitHubRepoItem,
  type GitHubRepositoriesSnapshot,
} from "@/data/github";

const GITHUB_USERNAME = "hmdimraan";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour server-side cache

interface GitHubCacheEntry {
  data: GitHubRepositoriesSnapshot;
  expiresAt: number;
}

let cachedSnapshot: GitHubCacheEntry | null = null;

interface RawGitHubRepo {
  name?: string;
  description?: string | null;
  language?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  fork?: boolean;
  html_url?: string;
  homepage?: string | null;
  updated_at?: string;
}

function sanitizeHttpsUrl(rawUrl: string | null | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const now = Date.now();
  if (cachedSnapshot && cachedSnapshot.expiresAt > now) {
    return Response.json(cachedSnapshot.data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Mohammed-Imraan-Portfolio",
  };
  const optionalToken = process.env.GITHUB_TOKEN?.trim();
  if (optionalToken) {
    headers.Authorization = `Bearer ${optionalToken}`;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const reposRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers,
        signal: controller.signal,
        cache: "no-store",
      },
    );

    clearTimeout(timeoutId);

    if (!reposRes.ok) {
      const fallback = cachedSnapshot?.data ?? VERIFIED_GITHUB_FALLBACK;
      return Response.json(
        {
          ...fallback,
          source: "fallback",
        } satisfies GitHubRepositoriesSnapshot,
        {
          status: 200,
          headers: {
            "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
          },
        },
      );
    }

    const reposJson = (await reposRes.json()) as RawGitHubRepo[];

    const repositories: GitHubRepoItem[] = Array.isArray(reposJson)
      ? reposJson
          .map((repo) => {
            const safeUrl = sanitizeHttpsUrl(repo.html_url);
            if (repo.fork || !repo.name || !safeUrl) return null;
            return {
              name: repo.name,
              description: repo.description?.trim() || null,
              language: repo.language || null,
              stars: Number(repo.stargazers_count ?? 0),
              forks: Number(repo.forks_count ?? 0),
              url: safeUrl,
              homepage: sanitizeHttpsUrl(repo.homepage),
              updatedAt: repo.updated_at || new Date().toISOString(),
            } satisfies GitHubRepoItem;
          })
          .filter((repo): repo is GitHubRepoItem => repo !== null)
      : VERIFIED_GITHUB_FALLBACK.repositories;

    const snapshot: GitHubRepositoriesSnapshot = {
      source: "live",
      profileUrl: GITHUB_PROFILE_URL,
      repositories,
    };

    cachedSnapshot = {
      data: snapshot,
      expiresAt: now + CACHE_TTL_MS,
    };

    return Response.json(snapshot, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    const fallback = cachedSnapshot?.data ?? VERIFIED_GITHUB_FALLBACK;
    return Response.json(
      {
        ...fallback,
        source: "fallback",
      } satisfies GitHubRepositoriesSnapshot,
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
        },
      },
    );
  }
}
