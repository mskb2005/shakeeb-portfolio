"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2, Star, Users } from "lucide-react";
import { BentoCard } from "./BentoCard";

interface GitHubUser {
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

export function GitHubCard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGitHub() {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch("https://api.github.com/users/mskb2005"),
          fetch(
            "https://api.github.com/users/mskb2005/repos?sort=updated&per_page=4"
          ),
        ]);
        if (userRes.ok) setUser(await userRes.json());
        if (repoRes.ok) setRepos(await repoRes.json());
      } catch {
        // Keep clean fallback if offline
      } finally {
        setLoading(false);
      }
    }
    loadGitHub();
  }, []);

  return (
    <BentoCard className="md:col-span-12" delay={0.22}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <FolderGit2 className="h-5 w-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-white">
            Live GitHub Activity (@mskb2005)
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-300">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono">
            <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" />
            {loading ? "..." : `${user?.public_repos ?? "--"} Repos`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono">
            <Users className="h-3.5 w-3.5 text-emerald-400" />
            {loading ? "..." : `${user?.followers ?? "--"} Followers`}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60"
              />
            ))
          : repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 transition hover:border-indigo-500/60 hover:bg-zinc-900"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate font-mono text-sm font-medium text-zinc-100 group-hover:text-white">
                    {repo.name}
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-indigo-400" />
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-zinc-400">
                  <span>{repo.language || "Code"}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400" />
                    {repo.stargazers_count}
                  </span>
                </div>
              </a>
            ))}
      </div>
    </BentoCard>
  );
}