"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LiveArchFlow from "./LiveArchFlow";
import SriLankaGlobe from "./SriLankaGlobe";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Compass,
  FileText,
  GitBranch,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";

type Lens = "recruiter" | "engineer" | "quick";

const LENS_COPY: Record<Lens, { label: string; text: string }> = {
  recruiter: {
    label: "Recruiter",
    text: "Second-year Computer Science student at the Open University of Sri Lanka, shipping production web apps and ISO C11 systems across internships at SWYNEX, Progree, and Nexlvr. Focused on clean code, reliable delivery, and software people actually use.",
  },
  engineer: {
    label: "Engineer",
    text: "I work across the stack: Next.js, TypeScript, and Tailwind CSS on the web, plus strict ISO C11 with file persistence and 27 automated edge-case checks on the systems side. Every project below syncs live from GitHub.",
  },
  quick: {
    label: "Quick",
    text: "CS student and software intern in Sri Lanka building full-stack web apps, ISO C11 tools, and live AI products.",
  },
};

const ACTIVE_ROLES = [
  { company: "SWYNEX Technologies", role: "C Programming Intern", dot: "bg-indigo-400" },
  { company: "Progree", role: "Web Development Intern", dot: "bg-sky-400" },
  { company: "Nexlvr", role: "Software Intern", dot: "bg-emerald-400" },
];

const CORE_STACK = ["Next.js 16", "TypeScript", "ISO C11", "Tailwind CSS", "AI APIs"];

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
    <section
      id="hero"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      {/* Subtle architectural grid and ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(99,102,241,0.18),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(56,189,248,0.12),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 7 columns: Identity, Interactive Lens, Primary Actions */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-300">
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

          <div className="space-y-3">
            <h1 className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              Muhammad Shakeeb
            </h1>
            <p className="text-lg font-medium text-zinc-300 sm:text-xl">
              Building fast web apps, ISO C11 systems, and live AI tools.
            </p>
          </div>

          {/* Visitor Lens Switcher */}
          <div className="space-y-3.5">
            <div
              role="tablist"
              aria-label="Choose intro style"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/90 p-1"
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
                    className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition ${
                      active ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-lens-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{LENS_COPY[key].label}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[84px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lens}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
                >
                  {LENS_COPY[lens].text}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 shadow-lg shadow-white/10 transition hover:bg-zinc-200"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
            <a
              href="https://github.com/mskb2005"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-white/25 hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mskb2005"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-white/25 hover:text-white"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right 5 columns: Live Engineering Panel */}
        <div className="min-w-0 lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/75 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

            {/* Panel Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                <span>shakeeb.dev / live</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                synced
              </span>
            </div>

            <div className="space-y-5 p-5">
              <LiveArchFlow />
              <SriLankaGlobe />
              {/* Live GitHub Push */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <GitBranch className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Latest GitHub Push</span>
                </div>
                {commit ? (
                  <a
                    href={commit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-xl border border-white/10 bg-zinc-950/70 p-3 transition hover:border-indigo-400/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-medium text-indigo-300 group-hover:underline">
                        {commit.repo}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                        {commit.when}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-zinc-400">
                      “{commit.message}”
                    </p>
                  </a>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3 text-xs text-zinc-500">
                    Syncing live from GitHub...
                  </div>
                )}
              </div>

              {/* Active Internships */}
              <div className="space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Current Internships
                </div>
                <div className="space-y-2">
                  {ACTIVE_ROLES.map((item) => (
                    <div
                      key={item.company}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`} />
                        <span className="truncate font-medium text-zinc-200">
                          {item.company}
                        </span>
                      </div>
                      <span className="shrink-0 text-zinc-400">{item.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Stack */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <Layers className="h-3.5 w-3.5 text-zinc-500" />
                  <span>Core Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Panel Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-zinc-950/60 px-5 py-3 text-xs">
              <span className="truncate text-zinc-500">OUSL · B.Sc. Computer Science</span>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-ai-guide"))}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-indigo-300 transition hover:text-indigo-200"
              >
                <Compass className="h-3.5 w-3.5" />
                20s Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;