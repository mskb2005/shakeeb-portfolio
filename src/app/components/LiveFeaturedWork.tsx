"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Sparkles, Star } from "lucide-react";
import { projects as caseStudies } from "../data/portfolio";
import { AutoProjectPreview } from "./AutoProjectPreview";
import { openAIGuide } from "./AIGuide";

const GITHUB_USERNAME = "mskb2005";

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  owner?: { login?: string };
};

type CaseStudyMatch = {
  slug?: string;
  title?: string;
  description?: string;
  summary?: string;
  highlight?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech?: string[];
  tags?: string[];
};

function findCaseStudy(repo: GitHubRepo): CaseStudyMatch | undefined {
  const lower = repo.name.toLowerCase();
  return (caseStudies as unknown as CaseStudyMatch[]).find((item) => {
    const slugMatch = item.slug?.toLowerCase() === lower;
    const urlMatch = item.githubUrl?.toLowerCase().includes(`/${lower}`);
    const titleMatch = item.title
      ?.toLowerCase()
      .replace(/\s+/g, "-")
      .includes(lower);
    return Boolean(slugMatch || urlMatch || titleMatch);
  });
}

function formatName(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function LiveFeaturedWork() {
  const [featured, setFeatured] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadStarred() {
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          const list: GitHubRepo[] =
            data?.featuredRepos ?? data?.starredRepos ?? data?.starred ?? [];
          if (active && Array.isArray(list) && list.length > 0) {
            setFeatured(list);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fall through to browser fallback
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/starred?per_page=100`
        );
        if (res.ok) {
          const all: GitHubRepo[] = await res.json();
          const mine = all.filter(
            (r) => r.owner?.login?.toLowerCase() === GITHUB_USERNAME.toLowerCase()
          );
          if (active) setFeatured(mine);
        }
      } catch {
        // Keep empty state gracefully
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadStarred();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-12">
        {[1, 2].map((n) => (
          <div
            key={n}
            className="h-[340px] animate-pulse rounded-3xl border border-white/10 bg-zinc-900/40"
          />
        ))}
      </div>
    );
  }

  if (featured.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-zinc-800 bg-zinc-950/50 p-12 text-center">
        <p className="text-sm text-zinc-400">
          No starred repositories from @{GITHUB_USERNAME} yet.
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Star any public repo on GitHub and it will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {featured.map((repo, index) => {
        const match = findCaseStudy(repo);
        const title = match?.title || formatName(repo.name);
        const description =
          match?.description ||
          match?.summary ||
          repo.description ||
          "Open-source project synced live from GitHub.";
        const liveUrl = match?.liveUrl || repo.homepage || "";
        const rawTags =
          match?.tags && match.tags.length > 0
            ? match.tags
            : match?.tech && match.tech.length > 0
              ? match.tech
              : [repo.language, ...(repo.topics ?? [])].filter(
                  (t): t is string => Boolean(t) && t !== "featured"
                );
        const tags = Array.from(new Set(rawTags)).slice(0, 6);
        const isReversed = index % 2 === 1;
        const cleanLiveUrl = liveUrl
          ? liveUrl.startsWith("http")
            ? liveUrl
            : `https://${liveUrl}`
          : "";

        return (
          <article
            key={repo.id}
            className="group grid grid-cols-1 min-w-0 max-w-full overflow-hidden items-center gap-6 md:gap-8 rounded-3xl border border-white/10 bg-zinc-900/40 p-6 backdrop-blur-sm transition hover:border-indigo-500/30 md:grid-cols-12 md:gap-10 md:p-8"
          >
            {/* Big visual preview side (7 of 12 columns) */}
            <div
              className={`min-w-0 md:col-span-7 ${isReversed ? "md:order-2" : "md:order-1"}`}
            >
              <div className="[&>div]:mb-0">
                <AutoProjectPreview
                  repoName={repo.name}
                  homepage={cleanLiveUrl}
                  title={title}
                />
              </div>
            </div>

            {/* Spacious story & actions side (5 of 12 columns) */}
            <div
              className={`flex min-w-0 flex-col justify-center space-y-5 md:col-span-5 ${
                isReversed ? "md:order-1" : "md:order-2"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-indigo-400">
                  0{index + 1}
                </span>
                <span className="h-1 w-1 rounded-full bg-zinc-600" />
                <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                  {match?.highlight || repo.language || "Featured Build"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  {repo.stargazers_count}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px]">
                  {description}
                </p>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {cleanLiveUrl && (
                  <a
                    href={cleanLiveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}

                {encodeURIComponent(repo.name) ? (
                  <Link
                    href={`/projects/${encodeURIComponent(repo.name)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950/70 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950/70 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <span>View Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() =>
                    openAIGuide({
                      prompt: `Tell me how Shakeeb built "${title}" and what makes it stand out.`,
                      mode: "tech",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/20"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ask AI</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default LiveFeaturedWork;