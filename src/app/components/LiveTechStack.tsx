"use client";

import { useEffect, useState } from "react";
import { Code2 } from "lucide-react";

const GITHUB_USERNAME = "mskb2005";

export function LiveTechStack() {
  const [skills, setSkills] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStack() {
      try {
        const res = await fetch("/api/github");
        const data = await res.json();

        if (!data.rateLimited && Array.isArray(data.techStack) && data.techStack.length > 0) {
          setSkills(data.techStack);
          setLoading(false);
          return;
        }

        // Browser fallback if server is rate-limited
        const fallbackRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`
        );
        if (fallbackRes.ok) {
          const repos = await fallbackRes.json();
          if (Array.isArray(repos)) {
            const techSet = new Set<string>();
            for (const repo of repos) {
              if (repo.language) techSet.add(repo.language);
              if (Array.isArray(repo.topics)) {
                for (const topic of repo.topics) {
                  if (topic && topic.toLowerCase() !== "featured") {
                    techSet.add(topic);
                  }
                }
              }
            }
            setSkills(Array.from(techSet));
          }
        }
      } catch {
        // Keep empty state gracefully
      } finally {
        setLoading(false);
      }
    }

    loadStack();
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Code2 className="h-4 w-4 text-indigo-400" />
          Tech Stack
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live GitHub
        </span>
      </div>

      {loading ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {[1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className="h-7 w-16 animate-pulse rounded-xl bg-zinc-800/70"
            />
          ))}
        </div>
      ) : skills.length === 0 ? (
        <p className="mt-3 text-xs text-zinc-500">
          Languages and topics from GitHub will appear here automatically.
        </p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default LiveTechStack;