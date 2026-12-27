import { NextResponse } from "next/server";

export async function GET() {
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "shakeeb-portfolio",
    };

    const [userRes, repoRes] = await Promise.all([
      fetch("https://api.github.com/users/mskb2005", {
        headers,
        next: { revalidate: 300 },
      }),
      fetch(
        "https://api.github.com/users/mskb2005/repos?sort=updated&per_page=100",
        {
          headers,
          next: { revalidate: 300 },
        }
      ),
    ]);

    if (!userRes.ok || !repoRes.ok) {
      return NextResponse.json(
        { user: null, repos: [], error: "GitHub API temporarily busy" },
        { status: 200 }
      );
    }

    const user = await userRes.json();
    const allRepos = await repoRes.json();

    const repos = Array.isArray(allRepos)
      ? allRepos.map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          html_url: r.html_url,
          homepage: r.homepage,
          language: r.language,
          stargazers_count: r.stargazers_count,
          updated_at: r.updated_at,
        }))
      : [];

    return NextResponse.json({
      user: {
        public_repos: user.public_repos ?? repos.length,
        followers: user.followers ?? 0,
      },
      repos,
    });
  } catch {
    return NextResponse.json({ user: null, repos: [] }, { status: 200 });
  }
}