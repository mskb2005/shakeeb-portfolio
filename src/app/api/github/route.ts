import { NextResponse } from "next/server";

const GITHUB_USERNAME = "mskb2005";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  pushed_at: string;
  topics?: string[];
  fork: boolean;
  owner?: {
    login?: string;
  };
}

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "shakeeb-portfolio",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes, starredRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`,
        {
          headers,
          signal: AbortSignal.timeout(5000),
          next: { revalidate: 300 },
        }
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/starred?per_page=100`,
        {
          headers,
          signal: AbortSignal.timeout(5000),
          next: { revalidate: 300 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json({
        rateLimited: true,
        public_repos: 0,
        followers: 0,
        repos: [],
        featuredRepos: [],
        techStack: [],
      });
    }

    const userData = await userRes.json();
    const reposData: GitHubRepo[] = await reposRes.json();
    const starredData: GitHubRepo[] = starredRes.ok ? await starredRes.json() : [];

    const repos = Array.isArray(reposData)
      ? reposData.map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description || "No description added yet.",
          html_url: repo.html_url,
          homepage: repo.homepage || "",
          language: repo.language || "Code",
          stargazers_count: repo.stargazers_count || 0,
          updated_at: repo.pushed_at || repo.updated_at,
          topics: repo.topics || [],
        }))
      : [];

    // Only keep starred repos owned by mskb2005
    const featuredRepos = Array.isArray(starredData)
      ? starredData
          .filter(
            (repo) =>
              repo.owner?.login?.toLowerCase() === GITHUB_USERNAME.toLowerCase()
          )
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description || "No description added yet.",
            html_url: repo.html_url,
            homepage: repo.homepage || "",
            language: repo.language || "Code",
            stargazers_count: repo.stargazers_count || 0,
            updated_at: repo.pushed_at || repo.updated_at,
            topics: repo.topics || [],
          }))
      : [];

    // Build live unique Tech Stack from languages and repo topics
    const techSet = new Set<string>();
    for (const repo of repos) {
      if (repo.language && repo.language !== "Code") {
        techSet.add(repo.language);
      }
      if (Array.isArray(repo.topics)) {
        for (const topic of repo.topics) {
          if (topic && topic.toLowerCase() !== "featured") {
            techSet.add(topic);
          }
        }
      }
    }

    return NextResponse.json({
      rateLimited: false,
      public_repos: userData.public_repos ?? repos.length,
      followers: userData.followers ?? 0,
      repos,
      featuredRepos,
      techStack: Array.from(techSet),
    });
  } catch {
    return NextResponse.json({
      rateLimited: true,
      public_repos: 0,
      followers: 0,
      repos: [],
      featuredRepos: [],
      techStack: [],
    });
  }
}