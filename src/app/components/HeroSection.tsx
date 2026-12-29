"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  FileText,
  GitBranch,
  Mail,
} from "lucide-react";

type Lens = "recruiter" | "engineer" | "quick";

const LENS_COPY: Record<Lens, { label: string; text: string }> = {
  recruiter: {
    label: "Recruiter",
    text: "Second-year Computer Science student at the Open University of Sri Lanka, currently building production web apps and ISO C11 systems across internships at SWYNEX, Progree, and Nexlvr. Focused on clean code, reliable delivery, and software people actually use.",
  },
  engineer: {
    label: "Engineer",
    text: "I build across the stack with Next.js, TypeScript, and Tailwind CSS on the web, and strict ISO C11 with file persistence and automated edge-case testing on the systems side. Every project below syncs live from GitHub.",
  },
  quick: {
    label: "Quick",
    text: "CS student and software intern in Sri Lanka building full-stack web apps, ISO C11 tools, and live AI products.",
  },
};

interface LatestCommit {
  repo: string;
  message: string;
  when: string;
  url: string;
}

function formatTimeAgo(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return "recently";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function HeroSection() {
  const [lens, setLens] = useState<Lens>("recruiter");
  const [clock, setClock] = useState<string>("");
  const [commit, setCommit] = useState<LatestCommit | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setClock(now);
      } catch {
        setClock("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadLatestCommit() {
      try {
        const res = await fetch(
          "https://api.github.com/users/mskb2005/events/public?per_page=10"
        );
        if (res.ok) {
          const events = (await res.json()) as Array<{
            type?: string;
            created_at?: string;
            repo?: { name?: string };
            payload?: { commits?: Array<{ message?: string }> };
          }>;
          const push = events.find(
            (e) =>
              e.type === "PushEvent" &&
              e.repo?.name &&
              e.payload?.commits &&
              e.payload.commits.length > 0
          );
          if (push && active) {
            const fullRepo = push.repo?.name ?? "mskb2005/shakeeb-portfolio";
            const shortRepo = fullRepo.split("/")[1] || fullRepo;
            const rawMsg = push.payload?.commits?.[0]?.message ?? "Updated code";
            setCommit({
              repo: shortRepo,
              message: rawMsg.split("\n")[0],
              when: push.created_at ? formatTimeAgo(push.created_at) : "recently",
              url: `https://github.com/${fullRepo}`,
            });
            return;
          }
        }
      } catch {
        // Fall through to /api/github fallback.
      }

      try {
        const ghRes = await fetch("/api/github");
        if (ghRes.ok) {
          const data = (await ghRes.json()) as {
            repos?: Array<{
              name?: string;
              html_url?: string;
              updated_at?: string;
              pushed_at?: string;
            }>;
          };
          const top = data.repos?.[0];
          if (top?.name && active) {
            setCommit({
              repo: top.name,
              message: "Latest active repository",
              when: top.pushed_at
                ? formatTimeAgo(top.pushed_at)
                : top.updated_at
                  ? formatTimeAgo(top.updated_at)
                  : "recently",
              url: top.html_url || `https://github.com/mskb2005/${top.name}`,
            });
          }
        }
      } catch {
        // Keep clean fallback if offline.
      }
    }

    loadLatestCommit();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="hero" className="scroll-mt-24 pt-6 sm:pt-10">
      <div className="max-w-3xl space-y-7">
        {/* Status + Live Clock */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Open for Software Internships
          </span>
          {clock && (
            <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              Sri Lanka · {clock}
            </span>
          )}
        </div>

        {/* Name + Role */}
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Muhammad Shakeeb
          </h1>
          <p className="text-lg font-medium text-zinc-400 sm:text-xl">
            Software & Full-Stack Developer
          </p>
        </div>

        {/* Idea 1: Visitor Lens Switcher */}
        <div className="space-y-3.5">
          <div
            role="tablist"
            aria-label="Choose intro style"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/70 p-1"
          >
            {(["recruiter", "engineer", "quick"] as Lens[]).map((key) => {
              const active = lens === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLens(key)}
                  className={
                    active
                      ? "rounded-full bg-white px-3.5 py-1 text-xs font-medium text-zinc-950 transition"
                      : "rounded-full px-3.5 py-1 text-xs font-medium text-zinc-400 transition hover:text-white"
                  }
                >
                  {LENS_COPY[key].label}
                </button>
              );
            })}
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {LENS_COPY[lens].text}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
          <a
            href="https://github.com/mskb2005"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mskb2005"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        </div>

        {/* Idea 2: Live GitHub Heartbeat Line */}
        <div className="border-t border-white/10 pt-5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-zinc-300">
              <GitBranch className="h-3.5 w-3.5 text-indigo-400" />
              Latest push:
            </span>
            {commit ? (
              <a
                href={commit.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-w-0 max-w-full items-center gap-1.5 text-zinc-300 transition hover:text-white"
              >
                <span className="shrink-0 font-mono text-indigo-300 group-hover:underline">
                  {commit.repo}
                </span>
                <span className="truncate text-zinc-400">
                  “{commit.message}”
                </span>
                <span className="shrink-0 text-zinc-500">· {commit.when}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-white" />
              </a>
            ) : (
              <span className="text-zinc-500">Syncing live from GitHub...</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;