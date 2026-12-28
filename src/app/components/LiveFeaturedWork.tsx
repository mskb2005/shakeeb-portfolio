"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import { projects as staticProjects } from "../data/portfolio";
import { AutoProjectPreview } from "./AutoProjectPreview";

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  language: string;
  stargazers_count: number;
  topics: string[];
}

interface CaseStudyMatch {
  slug?: string;
  title?: string;
  highlight?: string;
  description?: string;
  summary?: string;
  githubUrl?: string;
  liveUrl?: string;
  tags?: string[];
  tech?: string[];
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const GITHUB_USERNAME = "mskb2005";

export function LiveFeaturedWork() {
  const [featured, setFeatured] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStarred() {
      try {
        const res = await fetch("/api/github");
        const data = await res.json();

        if (!data.rateLimited && Array.isArray(data.featuredRepos)) {
          setFeatured(data.featuredRepos);
          setLoading(false);
          return;
        }

        const fallbackRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/starred?per_page=100`
        );
        if (fallbackRes.ok) {
          const starredData = await fallbackRes.json();
          if (Array.isArray(starredData)) {
            const ownStarred = starredData
              .filter(
                (repo) =>
                  repo.owner?.login?.toLowerCase() ===
                  GITHUB_USERNAME.toLowerCase()
              )
              .map((repo) => ({
                id: repo.id,
                name: repo.name,
                description: repo.description || "No description added yet.",
                html_url: repo.html_url,
                homepage: repo.homepage || "",
                language: repo.language || "Code",
                stargazers_count: repo.stargazers_count || 0,
                topics: repo.topics || [],
              }));
            setFeatured(ownStarred);
          }
        }
      } catch {
        // Keep empty state gracefully
      } finally {
        setLoading(false);
      }
    }

    loadStarred();
  }, []);

  const findCaseStudy = (repo: GitHubRepo): CaseStudyMatch | undefined => {
    const repoUrl = repo.html_url.toLowerCase();
    const repoName = repo.name.toLowerCase();
    return (staticProjects as CaseStudyMatch[]).find(
      (p) =>
        p.githubUrl?.toLowerCase() === repoUrl ||
        p.githubUrl?.toLowerCase().endsWith(`/${repoName}`) ||
        p.slug?.toLowerCase() === repoName
    );
  };

  return (
    <div id="projects" className="w-full rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
          <h2 className="text-lg font-semibold text-zinc-100">
            Featured Engineering Work
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            Synced from GitHub Stars
          </span>
        </div>
        <span className="text-xs text-zinc-500">
          {featured.length} {featured.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-44 animate-pulse rounded-2xl border border-zinc-800/60 bg-zinc-950/40"
            />
          ))}
        </div>
      ) : featured.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/40 p-8 text-center">
          <p className="text-sm text-zinc-400">
            No starred repositories from @{GITHUB_USERNAME} yet.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Star any of your own repos on GitHub and it will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {featured.map((repo) => {
            const match = findCaseStudy(repo);
            const title = match?.title || repo.name;
            const description =
              match?.description || match?.summary || repo.description;
            const liveUrl = match?.liveUrl || repo.homepage;
            const rawTags =
              match?.tags && match.tags.length > 0
                ? match.tags
                : match?.tech && match.tech.length > 0
                ? match.tech
                : [repo.language, ...repo.topics];
            const tags: string[] = rawTags.filter(Boolean).slice(0, 4);

            return (
              <div
                key={repo.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/70 bg-zinc-950/50 p-5 transition hover:border-indigo-500/40 hover:bg-zinc-900/70"
              >
                <div>
                    <AutoProjectPreview
  repoName={repo.name}
  homepage={liveUrl}
  title={title}
/>
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                      {match?.highlight || repo.language}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} GitHub`}
                        className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                      {liveUrl && (
                        <a
                          href={
                            liveUrl.startsWith("http")
                              ? liveUrl
                              : `https://${liveUrl}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${title} Live Demo`}
                          className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-emerald-500/40 hover:text-emerald-400"
                        >
                          <Globe className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-zinc-100 transition group-hover:text-indigo-300">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {description}
                  </p>

                  {tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-800/80 px-2.5 py-0.5 text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-800/60 pt-3">
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {repo.stargazers_count}
                  </span>

                  {match?.slug ? (
                    <Link
                      href={`/projects/${match.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                    >
                      Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                    >
                      View Repo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LiveFeaturedWork;