import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username")?.trim();

  if (!username) {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  try {
    const [userRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 1800 },
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 1800 },
      }),
    ]);

    if (!userRes.ok) {
      return NextResponse.json(
        {
          configured: true,
          username,
          error: `GitHub API returned status ${userRes.status} for "${username}".`,
        },
        { status: 200 }
      );
    }

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      html_url?: string;
    };
    const eventsJson = eventsRes.ok ? ((await eventsRes.json()) as unknown[]) : [];

    return NextResponse.json({
      configured: true,
      username,
      publicRepos: userJson.public_repos ?? 0,
      followers: userJson.followers ?? 0,
      recentEvents: Array.isArray(eventsJson) ? eventsJson.length : 0,
      profileUrl: userJson.html_url,
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        username,
        error: "Network error while contacting the GitHub API.",
      },
      { status: 200 }
    );
  }
}
