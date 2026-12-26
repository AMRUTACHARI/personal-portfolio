import { NextResponse } from "next/server";

export interface GitHubRepoItem {
  name: string;
  language: string | null;
  url: string;
}

export interface GitHubApiResponse {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos?: number;
  followers?: number;
  recentEvents?: number;
  repos?: GitHubRepoItem[];
}

const CACHE_TTL_MS = 1000 * 60 * 30;
const githubCache = new Map<string, { expiresAt: number; payload: GitHubApiResponse }>();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get("username") || "AMRUTACHARI").trim() || "AMRUTACHARI";
  const profileUrl = `https://github.com/${encodeURIComponent(username)}`;

  const cached = githubCache.get(username);
  if (cached && Date.now() < cached.expiresAt) {
    return NextResponse.json(cached.payload, { status: 200 });
  }

  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    const [userRes, eventsRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!userRes.ok) {
      return NextResponse.json(
        {
          available: false,
          username,
          profileUrl,
        } satisfies GitHubApiResponse,
        { status: 200 }
      );
    }

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      html_url?: string;
    };
    const eventsJson = eventsRes.ok ? ((await eventsRes.json()) as unknown[]) : [];
    const reposJson = reposRes.ok
      ? ((await reposRes.json()) as Array<{
          name?: string;
          language?: string | null;
          html_url?: string;
          fork?: boolean;
        }>)
      : [];

    const repos: GitHubRepoItem[] = Array.isArray(reposJson)
      ? reposJson
          .filter((r) => r && !r.fork && r.name && r.html_url)
          .slice(0, 4)
          .map((r) => ({
            name: r.name!,
            language: r.language ?? null,
            url: r.html_url!,
          }))
      : [];

    const payload: GitHubApiResponse = {
      available: true,
      username,
      profileUrl: userJson.html_url || profileUrl,
      publicRepos: userJson.public_repos ?? 0,
      followers: userJson.followers ?? 0,
      recentEvents: Array.isArray(eventsJson) ? eventsJson.length : 0,
      repos,
    };

    githubCache.set(username, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        available: false,
        username,
        profileUrl,
      } satisfies GitHubApiResponse,
      { status: 200 }
    );
  }
}
