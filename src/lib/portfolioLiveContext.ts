import { getSupabaseAdmin } from "./supabase";

let cachedRepoSummary = "";
let cachedAt = 0;
const REPO_CACHE_MS = 3 * 60 * 1000;

async function fetchWithTimeout(url: string, init: RequestInit = {}, ms = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

async function getLiveRepoUpdates(): Promise<string> {
  if (cachedRepoSummary && Date.now() - cachedAt < REPO_CACHE_MS) {
    return cachedRepoSummary;
  }

  const ghHeaders: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (process.env.GITHUB_TOKEN) {
    ghHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [readmeRes, commitsRes] = await Promise.allSettled([
    fetchWithTimeout(
      "https://raw.githubusercontent.com/mskb2005/shakeeb-portfolio/main/README.md"
    ),
    fetchWithTimeout(
      "https://api.github.com/repos/mskb2005/shakeeb-portfolio/commits?per_page=8",
      { headers: ghHeaders }
    ),
  ]);

  const parts: string[] = [];

  if (readmeRes.status === "fulfilled" && readmeRes.value.ok) {
    const text = (await readmeRes.value.text()).trim();
    if (text) {
      parts.push(`LATEST PORTFOLIO README (LIVE FROM GITHUB):\n${text.slice(0, 3200)}`);
    }
  }

  if (commitsRes.status === "fulfilled" && commitsRes.value.ok) {
    const commits = await commitsRes.value.json();
    if (Array.isArray(commits) && commits.length > 0) {
      const lines = commits
        .slice(0, 8)
        .map((c: { commit?: { message?: string; author?: { date?: string } } }) => {
          const msg = (c.commit?.message || "").split("\n")[0].trim();
          const date = (c.commit?.author?.date || "").slice(0, 10);
          return `- [${date}] ${msg}`;
        })
        .filter(Boolean);
      if (lines.length > 0) {
        parts.push(`RECENT PORTFOLIO UPDATES (LATEST COMMITS):\n${lines.join("\n")}`);
      }
    }
  }

  cachedRepoSummary = parts.join("\n\n");
  cachedAt = Date.now();
  return cachedRepoSummary;
}

async function getLiveDiarySummary(): Promise<string> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return "";

  try {
    const queryPromise = supabase
      .from("guestbook_entries")
      .select("name, role, message, created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(8);

    const timeoutPromise = new Promise<{ data: null }>((resolve) =>
      setTimeout(() => resolve({ data: null }), 2200)
    );

    const result = await Promise.race([queryPromise, timeoutPromise]);
    const rows = result?.data;
    if (!Array.isArray(rows)) return "";

    if (rows.length === 0) {
      return "LIVE VISITOR DIARY (/guestbook): Currently 0 entries. Visitors can sign it at /guestbook.";
    }

    const lines = rows.map(
      (r: { name: string; role?: string | null; message: string; created_at: string }) => {
        const date = (r.created_at || "").slice(0, 10);
        const rolePart = r.role ? ` (${r.role})` : "";
        return `- ${r.name}${rolePart} on ${date}: "${r.message}"`;
      }
    );

    return `LIVE VISITOR DIARY (/guestbook, showing latest ${rows.length} entries from Supabase PostgreSQL):\n${lines.join("\n")}`;
  } catch {
    return "";
  }
}

export async function getAutoPortfolioUpdates(): Promise<string> {
  const [repoPart, diaryPart] = await Promise.all([
    getLiveRepoUpdates(),
    getLiveDiarySummary(),
  ]);
  return [repoPart, diaryPart].filter(Boolean).join("\n\n");
}