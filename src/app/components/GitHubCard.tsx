"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2, Globe, Search, Star, Users } from "lucide-react";
import { BentoCard } from "./BentoCard";

interface GitHubUser {
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
}

export function GitHubCard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function loadGitHub() {
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setRepos(data.repos || []);
        }
      } finally {
        setLoading(false);
      }
    }
    loadGitHub();
  }, []);

  const filtered = repos.filter((r) =>
    `${r.name} ${r.description || ""} ${r.language || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const visibleRepos = showAll ? filtered : filtered.slice(0, 8);

  return (
    <BentoCard className="md:col-span-12" delay={0.22}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <FolderGit2 className="h-5 w-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-white">
            All Live GitHub Projects (@mskb2005)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter repos..."
              className="rounded-lg border border-zinc-800 bg-zinc-900 py-1.5 pr-3 pl-8 text-xs text-white placeholder-zinc-500 outline-none focus:border-indigo-500"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono">
            <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" />
            {loading ? "..." : `${user?.public_repos ?? repos.length} Repos`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono">
            <Users className="h-3.5 w-3.5 text-emerald-400" />
            {loading ? "..." : `${user?.followers ?? 0} Followers`}
          </span>
        </div>
      </div>

      {/* Contribution Graph */}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-3">
        <img
          src="https://ghchart.rshah.org/6366f1/mskb2005"
          alt="mskb2005 GitHub Contribution Graph"
          className="min-w-[640px] w-full opacity-90"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60"
              />
            ))
          : visibleRepos.map((repo) => (
              <div
                key={repo.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 transition hover:border-indigo-500/60 hover:bg-zinc-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate font-mono text-sm font-medium text-zinc-100 hover:text-indigo-300"
                    >
                      {repo.name}
                    </a>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer"
                          title="Live Demo"
                          className="text-emerald-400 hover:text-emerald-300"
                        >
                          <Globe className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        title="Open on GitHub"
                        className="text-zinc-500 hover:text-indigo-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                  {repo.description && (
                    <p className="mt-2 line-clamp-2 text-xs text-zinc-400">
                      {repo.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-zinc-400">
                  <span>{repo.language || "Code"}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                </div>
              </div>
            ))}
      </div>

      {!loading && filtered.length > 8 && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-500 hover:text-white"
          >
            {showAll
              ? "Show Fewer Repos"
              : `Show All ${filtered.length} GitHub Repos`}
          </button>
        </div>
      )}
    </BentoCard>
  );
}