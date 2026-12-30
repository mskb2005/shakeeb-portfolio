import { connection, NextResponse } from "next/server";

const OWNER = "mskb2005";

export async function GET(req: Request) {
  await connection();

  const { searchParams } = new URL(req.url);
  const rawSlug = (searchParams.get("repo") || "").trim();

  if (!rawSlug || !/^[a-zA-Z0-9._-]+$/.test(rawSlug)) {
    return NextResponse.json({ error: "Invalid project name." }, { status: 400 });
  }

  const baseHeaders: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "shakeeb-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    baseHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [repoRes, langRes, commitsRes, readmeRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${OWNER}/${rawSlug}`, {
        headers: baseHeaders,
        cache: "no-store",
      }),
      fetch(`https://api.github.com/repos/${OWNER}/${rawSlug}/languages`, {
        headers: baseHeaders,
        cache: "no-store",
      }),
      fetch(
        `https://api.github.com/repos/${OWNER}/${rawSlug}/commits?per_page=8`,
        {
          headers: baseHeaders,
          cache: "no-store",
        }
      ),
      fetch(`https://api.github.com/repos/${OWNER}/${rawSlug}/readme`, {
        headers: {
          ...baseHeaders,
          Accept: "application/vnd.github.raw+json",
        },
        cache: "no-store",
      }),
    ]);

    if (!repoRes.ok) {
      return NextResponse.json(
        { error: "Project not found on GitHub." },
        { status: 404 }
      );
    }

    const repoData = await repoRes.json();
    const languagesData = langRes.ok ? await langRes.json() : {};
    const commitsRaw = commitsRes.ok ? await commitsRes.json() : [];
    const readmeText = readmeRes.ok ? await readmeRes.text() : "";

    const commits = Array.isArray(commitsRaw)
      ? commitsRaw.slice(0, 8).map(
          (c: {
            sha?: string;
            html_url?: string;
            commit?: { message?: string; author?: { date?: string } };
          }) => ({
            sha: (c.sha || "").slice(0, 7),
            url: c.html_url || repoData.html_url,
            message: (c.commit?.message || "").split("\n")[0].trim(),
            date: c.commit?.author?.date || "",
          })
        )
      : [];

    return NextResponse.json(
      {
        repo: {
          name: repoData.name,
          fullName: repoData.full_name,
          description: repoData.description || "",
          homepage: repoData.homepage || "",
          htmlUrl: repoData.html_url,
          stars: repoData.stargazers_count ?? 0,
          forks: repoData.forks_count ?? 0,
          language: repoData.language || "",
          topics: Array.isArray(repoData.topics) ? repoData.topics : [],
          updatedAt: repoData.pushed_at || repoData.updated_at || "",
          defaultBranch: repoData.default_branch || "main",
        },
        languages: languagesData && typeof languagesData === "object" ? languagesData : {},
        commits,
        readme: readmeText,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not load project details from GitHub." },
      { status: 500 }
    );
  }
}