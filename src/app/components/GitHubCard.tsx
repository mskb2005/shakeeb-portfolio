"use client";

import { useEffect, useState } from "react";
import {
  GitBranch,
  Star,
  ExternalLink,
  Search,
  Globe,
  Users,
  FolderGit2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  language: string;
  stargazers_count: number;
  updated_at: string;
}

const GITHUB_USERNAME = "mskb2005";

export function GitHubCard() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [followers, setFollowers] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const res = await fetch("/api/github");
        const data = await res.json();

        if (!data.rateLimited && Array.isArray(data.repos) && data.repos.length > 0) {
          setRepos(data.repos);
          setPublicRepos(data.public_repos);
          setFollowers(data.followers);
          setLoading(false);
          return;
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`
          ),
        ]);

        if (userRes.ok && reposRes.ok) {
          const userData = await userRes.json();
          const reposData = await reposRes.json();

          if (Array.isArray(reposData)) {
            const mapped: Repo[] = reposData.map((repo) => ({
              id: repo.id,
              name: repo.name,
              description: repo.description || "No description added yet.",
              html_url: repo.html_url,
              homepage: repo.homepage || "",
              language: repo.language || "Code",
              stargazers_count: repo.stargazers_count || 0,
              updated_at: repo.pushed_at || repo.updated_at,
            }));
            setRepos(mapped);
            setPublicRepos(userData.public_repos ?? mapped.length);
            setFollowers(userData.followers ?? 0);
          }
        }
      } catch {
        // Keep graceful empty state if offline
      } finally {
        setLoading(false);
      }
    }

    loadGitHubData();
  }, []);

  const filteredRepos = repos.filter((repo) => {
    const q = search.toLowerCase();
    return (
      repo.name.toLowerCase().includes(q) ||
      repo.description.toLowerCase().includes(q) ||
      repo.language.toLowerCase().includes(q)
    );
  });

  const visibleRepos =
    search.trim() || showAll ? filteredRepos : filteredRepos.slice(0, 6);

  return (
    <div className="w-full rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <GitBranch className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-zinc-100">
            All Live GitHub Projects (@{GITHUB_USERNAME})
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter repos..."
              className="w-44 rounded-full border border-zinc-800 bg-zinc-950/70 py-1.5 pl-8 pr-3 text-xs text-zinc-200 placeholder-zinc-500 outline-none focus:border-indigo-500/60"
            />
          </div>

          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" />
              {publicRepos !== null ? `${publicRepos} Repos` : "-- Repos"}
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Users className="h-3.5 w-3.5 text-emerald-400" />
              {followers !== null ? `${followers} Followers` : "-- Followers"}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6 overflow-x-auto rounded-2xl border border-zinc-800/70 bg-zinc-950/60 p-4">
        <img
          src={`https://ghchart.rshah.org/6366f1/${GITHUB_USERNAME}`}
          alt="Muhammad Shakeeb GitHub Contribution Graph"
          className="w-full min-w-[600px] opacity-90"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl border border-zinc-800/60 bg-zinc-950/40"
            />
          ))}
        </div>
      ) : visibleRepos.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500">
          No matching repositories found.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRepos.map((repo) => (
              <div
                key={repo.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/70 bg-zinc-950/50 p-4 transition hover:border-indigo-500/40 hover:bg-zinc-900/70"
              >
                <div>
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm font-medium text-zinc-100 transition group-hover:text-indigo-400"
                    >
                      {repo.name}
                    </a>
                    <div className="flex shrink-0 items-center gap-2">
                      {repo.homepage && (
                        <a
                          href={
                            repo.homepage.startsWith("http")
                              ? repo.homepage
                              : `https://${repo.homepage}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Live Demo"
                          className="text-zinc-500 transition hover:text-emerald-400"
                        >
                          <Globe className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View on GitHub"
                        className="text-zinc-500 transition hover:text-zinc-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-500">
                  <span className="rounded-full bg-zinc-800/80 px-2.5 py-0.5 text-zinc-300">
                    {repo.language}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {!search.trim() && filteredRepos.length > 6 && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-800 bg-zinc-950/70 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-500/50 hover:text-white"
              >
                {showAll ? (
                  <>
                    Show less <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Show all {filteredRepos.length} repos
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default GitHubCard;