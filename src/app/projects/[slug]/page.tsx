"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Code2,
  ExternalLink,
  GitBranch,
  GitCommit,
  Sparkles,
  Star,
} from "lucide-react";

type RepoInfo = {
  name: string;
  fullName: string;
  description: string;
  homepage: string;
  htmlUrl: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
  updatedAt: string;
  defaultBranch: string;
};

type CommitItem = {
  sha: string;
  url: string;
  message: string;
  date: string;
};

type ProjectPayload = {
  repo: RepoInfo;
  languages: Record<string, number>;
  commits: CommitItem[];
  readme: string;
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-sky-400",
  JavaScript: "bg-amber-400",
  C: "bg-indigo-400",
  CSS: "bg-fuchsia-400",
  HTML: "bg-orange-400",
  Python: "bg-emerald-400",
  Java: "bg-rose-400",
  Dart: "bg-cyan-400",
};

const CODE_FENCE = "`".repeat(3);

function formatInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+)/g);
  return tokens.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[12px] text-emerald-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={idx}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
        >
          {mdLink[1]}
        </a>
      );
    }
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function ReadmeView({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const out: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      if (trimmed.startsWith(CODE_FENCE)) {
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith(CODE_FENCE)) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        out.push(
          <pre
            key={`code-${i}`}
            className="my-4 overflow-x-auto rounded-xl border border-white/10 bg-black/70 p-4 font-mono text-xs leading-relaxed text-zinc-200"
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        out.push(<div key={`hr-${i}`} className="my-6 h-px bg-white/10" />);
        i++;
        continue;
      }

      if (trimmed.startsWith("### ")) {
        out.push(
          <h3 key={`h3-${i}`} className="mt-6 mb-2 text-base font-semibold text-white">
            {formatInline(trimmed.slice(4))}
          </h3>
        );
        i++;
        continue;
      }
      if (trimmed.startsWith("## ")) {
        out.push(
          <h2
            key={`h2-${i}`}
            className="mt-8 mb-3 border-b border-white/10 pb-2 text-xl font-bold tracking-tight text-white"
          >
            {formatInline(trimmed.slice(3))}
          </h2>
        );
        i++;
        continue;
      }
      if (trimmed.startsWith("# ")) {
        out.push(
          <h2 key={`h1-${i}`} className="mt-4 mb-3 text-2xl font-bold tracking-tight text-white">
            {formatInline(trimmed.slice(2))}
          </h2>
        );
        i++;
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        const items: string[] = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
          i++;
        }
        out.push(
          <ul
            key={`ul-${i}`}
            className="my-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300"
          >
            {items.map((item, idx) => (
              <li key={idx}>{formatInline(item)}</li>
            ))}
          </ul>
        );
        continue;
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
          i++;
        }
        out.push(
          <ol
            key={`ol-${i}`}
            className="my-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-300"
          >
            {items.map((item, idx) => (
              <li key={idx}>{formatInline(item)}</li>
            ))}
          </ol>
        );
        continue;
      }

      const paraLines: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith("#") &&
        !lines[i].trim().startsWith(CODE_FENCE) &&
        !/^[-*]\s+/.test(lines[i].trim()) &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !/^---+$/.test(lines[i].trim())
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      out.push(
        <p key={`p-${i}`} className="my-3 text-sm leading-7 text-zinc-300">
          {formatInline(paraLines.join(" "))}
        </p>
      );
    }

    return out;
  }, [markdown]);

  return <div>{blocks}</div>;
}

function ProjectCaseStudyContent() {
  const params = useParams();
  const slug = Array.isArray(params?.slug)
    ? params.slug[0]
    : (params?.slug as string) || "";

  const [data, setData] = useState<ProjectPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imgFallback, setImgFallback] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError("");
    setImgFallback(false);

    fetch(`/api/github/project?repo=${encodeURIComponent(slug)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || "Could not load project.");
        setData(json);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Could not load project.");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const langList = useMemo(() => {
    if (!data?.languages) return [];
    const entries = Object.entries(data.languages);
    const total = entries.reduce((sum, [, val]) => sum + val, 0);
    if (total === 0) return [];
    return entries
      .sort((a, b) => b[1] - a[1])
      .map(([name, bytes]) => ({
        name,
        pct: Math.max(1, Math.round((bytes / total) * 100)),
      }));
  }, [data]);

  const previewUrl = useMemo(() => {
    if (!data?.repo) return "";
    const name = data.repo.name.toLowerCase();
    const ogCard = `https://opengraph.githubassets.com/1/${data.repo.fullName}`;
    if (imgFallback) return ogCard;
    if (name === "shakeeb-portfolio") return "/opengraph-image";
    if (name.includes("easing")) return ogCard;
    if (data.repo.homepage) {
      return `https://api.microlink.io/?url=${encodeURIComponent(
        data.repo.homepage
      )}&screenshot=true&meta=false&embed=screenshot.url`;
    }
    return ogCard;
  }, [data, imgFallback]);

  const openAIGuide = () => {
    window.dispatchEvent(new CustomEvent("open-ai-guide"));
  };

  return (
    <main className="overflow-x-hidden [&_h1]:break-words [&_p]:break-words [&_li]:break-words [&_a]:break-words [&_code]:break-all [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre_code]:break-normal [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto min-h-screen bg-[#06070a] px-4 pt-8 pb-28 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-mono text-zinc-300 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to projects
          </Link>

          <button
            type="button"
            onClick={openAIGuide}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-mono text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Ask AI about this project
          </button>
        </div>

        {loading ? (
          <div className="space-y-4">
            <div className="h-12 w-2/3 animate-pulse rounded-xl bg-white/[0.05]" />
            <div className="h-64 w-full animate-pulse rounded-2xl bg-white/[0.04]" />
            <div className="h-48 w-full animate-pulse rounded-2xl bg-white/[0.04]" />
          </div>
        ) : error || !data ? (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-6 text-sm text-rose-200">
            {error || "Project not found."}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                  Live GitHub Case Study
                </span>
                {data.repo.language && (
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-zinc-200">
                    {data.repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-amber-400" />
                  {data.repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="h-3.5 w-3.5 text-sky-400" />
                  {data.repo.forks}
                </span>
                {data.repo.updatedAt && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                    Updated {new Date(data.repo.updatedAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {data.repo.name}
              </h1>

              {data.repo.description && (
                <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
                  {data.repo.description}
                </p>
              )}

              {data.repo.topics.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {data.repo.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-zinc-300"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {data.repo.homepage && (
                  <a
                    href={data.repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                <a
                  href={data.repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/10"
                >
                  <Code2 className="h-4 w-4" />
                  View Source on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </header>

            {previewUrl && (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                <img
                  src={previewUrl}
                  alt={data.repo.name}
                  onError={() => setImgFallback(true)}
                  className="max-h-[420px] w-full object-cover"
                />
              </div>
            )}

            {langList.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-zinc-950/75 p-5">
                <div className="mb-3 text-xs font-mono tracking-wider text-zinc-400 uppercase">
                  Codebase Breakdown
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  {langList.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%` }}
                      className={LANG_COLORS[lang.name] || "bg-zinc-400"}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-mono text-zinc-300">
                  {langList.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          LANG_COLORS[lang.name] || "bg-zinc-400"
                        }`}
                      />
                      {lang.name} {lang.pct}%
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-2xl border border-white/10 bg-zinc-950/75 p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono text-zinc-400">
                <span>README.md / Auto-Synced Case Study</span>
                <span>{data.repo.defaultBranch}</span>
              </div>

              {data.readme ? (
                <ReadmeView markdown={data.readme} />
              ) : (
                <p className="text-sm text-zinc-400">
                  No README.md file found in this repository yet. Add a README.md on
                  GitHub and this case study page will update automatically.
                </p>
              )}
            </section>

            {data.commits.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-zinc-950/75 p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-mono tracking-wider text-zinc-400 uppercase">
                  <GitCommit className="h-4 w-4 text-emerald-400" />
                  <span>Recent Engineering Commits</span>
                </div>
                <div className="space-y-3">
                  {data.commits.map((c) => (
                    <a
                      key={c.sha}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-xs transition hover:border-emerald-400/30 hover:bg-white/[0.05]"
                    >
                      <div className="min-w-0">
                        <span className="mr-2 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          {c.sha}
                        </span>
                        <span className="text-zinc-200">{c.message}</span>
                      </div>
                      <span className="shrink-0 font-mono text-zinc-500">
                        {c.date ? new Date(c.date).toLocaleDateString() : ""}
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        )}
      </div>
    </main>
  );
}

export default function ProjectCaseStudyPage() { return (<Suspense fallback={<main className="overflow-x-hidden [&_h1]:break-words [&_p]:break-words [&_li]:break-words [&_a]:break-words [&_code]:break-all [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre_code]:break-normal [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto min-h-screen bg-[#06070a]" />}><ProjectCaseStudyContent /></Suspense>); }
