"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Globe,
  Mail,
  MapPin,
  RefreshCw,
} from "lucide-react";

type SheetItem = {
  type: string;
  title: string;
  organization: string;
  date: string;
  status: string;
  description: string;
  linkUrl: string;
  credentialId: string;
};

type RepoItem = {
  id: number | string;
  name: string;
  description: string;
  html_url: string;
  homepage?: string;
  language?: string;
  topics?: string[];
};

const FALLBACK_INTERNSHIPS: SheetItem[] = [
  {
    type: "Internship",
    title: "C Programming Intern",
    organization: "SWYNEX Technologies",
    date: "Dec 2026 - Jan 2027",
    status: "Verified",
    description:
      "Built 4 public ISO C11 repositories covering invoice calculation, persistent inventory storage, menu validation, and 27 automated edge-case checks.",
    linkUrl: "",
    credentialId: "SWX-CERT-2026-001296",
  },
  {
    type: "Internship",
    title: "Web Development Intern",
    organization: "Progree",
    date: "Dec 2026 - Jan 2027",
    status: "Completed",
    description:
      "Delivered 3 web projects on GitHub: a personal portfolio site, a task dashboard, and an e-commerce app.",
    linkUrl: "https://mskb2005.github.io/progree-portfolio/",
    credentialId: "",
  },
  {
    type: "Internship",
    title: "Software Intern",
    organization: "Nexlvr",
    date: "Dec 2026 - Jan 2027",
    status: "Active",
    description:
      "Enrolled in a 1-month software internship focused on applied programming tasks.",
    linkUrl: "",
    credentialId: "",
  },
];

const FALLBACK_CREDENTIALS: SheetItem[] = [
  {
    type: "Credential",
    title: "Community Influencer",
    organization: "Microsoft Student Ambassadors",
    date: "2026",
    status: "Active",
    description: "",
    linkUrl: "",
    credentialId: "",
  },
  {
    type: "Certificate",
    title: "Applied Skills: C#",
    organization: "Microsoft Learn",
    date: "Dec 2026",
    status: "Verified",
    description: "",
    linkUrl: "",
    credentialId: "",
  },
  {
    type: "Credential",
    title: "Member & GEAR AI Agents Track",
    organization: "Google Developer Groups (GDG)",
    date: "2026",
    status: "Active",
    description: "",
    linkUrl: "",
    credentialId: "",
  },
];

const FALLBACK_PROJECTS: RepoItem[] = [
  {
    id: "shakeeb-portfolio",
    name: "shakeeb-portfolio",
    description:
      "Dark Bento-Grid developer portfolio with live GitHub sync, Google Sheet CMS sync, a 3-mode Gemini AI assistant, floating dock, and contact form.",
    html_url: "https://github.com/mskb2005/shakeeb-portfolio",
    homepage: "https://shakeeb-portfolio-azure.vercel.app",
    language: "TypeScript",
    topics: ["nextjs-16", "tailwind-css", "framer-motion", "gemini-api"],
  },
  {
    id: "easing-playground",
    name: "easing-playground",
    description:
      "Interactive browser tool for previewing and comparing CSS animation easing curves in real time.",
    html_url: "https://github.com/mskb2005/easing-playground",
    homepage: "https://mskb2005.github.io/easing-playground/",
    language: "JavaScript",
    topics: ["css", "github-pages"],
  },
];

const FALLBACK_SKILLS = [
  "TypeScript",
  "JavaScript",
  "C",
  "C#",
  "HTML",
  "CSS",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Gemini API",
  "Git",
  "GitHub",
  "Vercel",
];

function readField(row: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return "";
}

function normalizeUpdates(payload: unknown): SheetItem[] {
  const rawList = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
      ? ((payload as Record<string, unknown>).updates ??
          (payload as Record<string, unknown>).items ??
          (payload as Record<string, unknown>).rows ??
          [])
      : [];

  if (!Array.isArray(rawList)) return [];

  return rawList
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const r = entry as Record<string, unknown>;
      return {
        type: readField(r, ["type", "Type"]),
        title: readField(r, ["title", "Title"]),
        organization: readField(r, ["organization", "Organization"]),
        date: readField(r, ["date", "Date"]),
        status: readField(r, ["status", "Status"]),
        description: readField(r, ["description", "Description"]),
        linkUrl: readField(r, ["linkUrl", "link_url", "Link_URL", "url"]),
        credentialId: readField(r, [
          "credentialId",
          "credential_id",
          "Credential_ID",
        ]),
      };
    })
    .filter((item) => item.title || item.organization);
}

function normalizeRepos(payload: unknown): {
  projects: RepoItem[];
  skills: string[];
} {
  if (!payload || typeof payload !== "object") {
    return { projects: [], skills: [] };
  }
  const obj = payload as Record<string, unknown>;
  const rawProjects = (obj.featuredRepos ??
    obj.starredRepos ??
    obj.starred ??
    obj.featured ??
    obj.repos ??
    []) as unknown[];

  const projects: RepoItem[] = Array.isArray(rawProjects)
    ? rawProjects
        .filter((r) => r && typeof r === "object")
        .map((r) => {
          const item = r as Record<string, unknown>;
          return {
            id: String(item.id ?? item.name ?? Math.random()),
            name: String(item.name ?? ""),
            description: String(item.description ?? "Open-source project on GitHub."),
            html_url: String(item.html_url ?? item.url ?? "https://github.com/mskb2005"),
            homepage: typeof item.homepage === "string" ? item.homepage : "",
            language: typeof item.language === "string" ? item.language : "",
            topics: Array.isArray(item.topics)
              ? item.topics.filter((t) => typeof t === "string" && t !== "featured")
              : [],
          };
        })
        .filter((p) => p.name)
        .slice(0, 4)
    : [];

  const rawSkills = obj.techStack;
  const skills: string[] = Array.isArray(rawSkills)
    ? rawSkills.filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    : [];

  return { projects, skills };
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function LiveResumePage() {
  const [internships, setInternships] = useState<SheetItem[]>(FALLBACK_INTERNSHIPS);
  const [credentials, setCredentials] = useState<SheetItem[]>(FALLBACK_CREDENTIALS);
  const [projects, setProjects] = useState<RepoItem[]>(FALLBACK_PROJECTS);
  const [skills, setSkills] = useState<string[]>(FALLBACK_SKILLS);
  const [syncing, setSyncing] = useState(true);
  const [lastSynced, setLastSynced] = useState<string>("");

  useEffect(() => {
    let active = true;

    async function loadLiveResume() {
      setSyncing(true);
      try {
        const [updatesRes, githubRes] = await Promise.allSettled([
          fetch("/api/updates"),
          fetch("/api/github"),
        ]);

        if (!active) return;

        if (updatesRes.status === "fulfilled" && updatesRes.value.ok) {
          const updatesJson = await updatesRes.value.json();
          const allItems = normalizeUpdates(updatesJson);
          const nextInternships = allItems.filter(
            (i) => i.type.toLowerCase() === "internship"
          );
          const nextCreds = allItems.filter((i) => {
            const t = i.type.toLowerCase();
            return t === "certificate" || t === "credential";
          });
          if (nextInternships.length > 0) setInternships(nextInternships);
          if (nextCreds.length > 0) setCredentials(nextCreds);
        }

        if (githubRes.status === "fulfilled" && githubRes.value.ok) {
          const githubJson = await githubRes.value.json();
          const parsed = normalizeRepos(githubJson);
          if (parsed.projects.length > 0) setProjects(parsed.projects);
          if (parsed.skills.length > 0) {
            const merged = Array.from(
              new Set([...parsed.skills, "Next.js", "Tailwind CSS", "Gemini API", "Git"])
            ).slice(0, 18);
            setSkills(merged);
          }
        }

        setLastSynced(
          new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        );
      } finally {
        if (active) setSyncing(false);
      }
    }

    loadLiveResume();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-zinc-950 px-4 py-8 text-slate-900 print:bg-white print:p-0"
      style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
    >
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 8mm 10mm 8mm 10mm;
          }
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print,
          nav,
          [role="navigation"] {
            display: none !important;
          }
          .resume-sheet {
            box-shadow: none !important;
            margin: 0 !important;
            max-width: 100% !important;
            border-radius: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>

      {/* Top action bar (hidden when printing) */}
      <div className="no-print mx-auto mb-5 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin text-indigo-400" : "text-emerald-400"}`} />
            {syncing
              ? "Syncing live data..."
              : lastSynced
                ? `Synced at ${lastSynced}`
                : "Live Resume"}
          </span>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* A4 Editorial Resume Sheet */}
      <article className="resume-sheet mx-auto max-w-[820px] rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        {/* Header banner */}
        <header className="relative mb-5 overflow-hidden rounded-xl bg-slate-900 px-6 py-5 text-white">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 88% 18%, rgba(99,102,241,0.3), transparent 48%), radial-gradient(circle at 10% 92%, rgba(56,189,248,0.16), transparent 44%)",
            }}
          />
          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/50 bg-indigo-500/20 text-xl font-bold text-indigo-100"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                MS
              </div>
              <div>
                <h1
                  className="text-2xl font-bold tracking-tight text-white md:text-[26px]"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Muhammad Shakeeb
                </h1>
                <p className="text-xs font-medium text-indigo-300 md:text-[13px]">
                  Full-Stack & AI Developer · Undergraduate Student
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1 text-[11.5px] text-slate-300 sm:items-end">
              <span className="inline-flex items-center gap-1.5">
                Valaichenai, Sri Lanka
                <MapPin className="h-3 w-3 text-indigo-400" />
              </span>
              <a
                href="mailto:mgmshakeeb2005@gmail.com"
                className="inline-flex items-center gap-1.5 text-slate-100 hover:underline"
              >
                mgmshakeeb2005@gmail.com
                <Mail className="h-3 w-3 text-indigo-400" />
              </a>
              <a
                href="https://shakeeb-portfolio-azure.vercel.app"
                className="inline-flex items-center gap-1.5 text-slate-100 hover:underline"
              >
                shakeeb-portfolio-azure.vercel.app
                <Globe className="h-3 w-3 text-indigo-400" />
              </a>
              <div className="text-[11px] text-slate-300">
                <a href="https://github.com/mskb2005" className="hover:underline">
                  github.com/mskb2005
                </a>
                <span className="mx-1.5">·</span>
                <a
                  href="https://www.linkedin.com/in/mskb2005"
                  className="hover:underline"
                >
                  linkedin.com/in/mskb2005
                </a>
              </div>
            </div>
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[3.5px]"
            style={{
              background:
                "linear-gradient(90deg, #6366f1 0%, #38bdf8 55%, rgba(56,189,248,0.12) 100%)",
            }}
          />
        </header>

        {/* Two-column body */}
        <div className="grid gap-5 md:grid-cols-[1.78fr_1fr] print:grid-cols-[1.78fr_1fr]">
          {/* Main Column */}
          <div className="space-y-4">
            <section>
              <div className="mb-2 flex items-baseline gap-2 border-b border-slate-200 pb-1">
                <span
                  className="text-xs font-bold text-indigo-500"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  01
                </span>
                <h2
                  className="text-[15px] font-bold text-slate-900"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Profile
                </h2>
              </div>
              <p className="text-[12.5px] leading-relaxed text-slate-700">
                Second-year B.Sc. student in Computer Science, Chemistry, and
                Physics at the Open University of Sri Lanka. I build practical
                web apps with Next.js, TypeScript, and AI APIs, alongside
                reliable ISO C11 systems. Active across software internships,
                open-source projects, and developer communities.
              </p>
            </section>

            <section>
              <div className="mb-2.5 flex items-baseline gap-2 border-b border-slate-200 pb-1">
                <span
                  className="text-xs font-bold text-indigo-500"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  02
                </span>
                <h2
                  className="text-[15px] font-bold text-slate-900"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Internships
                </h2>
              </div>

              <div className="ml-1.5 space-y-3 border-l-[1.5px] border-indigo-200 pl-4">
                {internships.map((item, idx) => (
                  <div key={`${item.title}-${idx}`} className="relative break-inside-avoid">
                    <span className="absolute -left-[21.5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-700 ring-1 ring-indigo-200" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-slate-900">
                        {item.title}
                      </span>
                      {item.date && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                          {item.date}
                        </span>
                      )}
                    </div>
                    <div className="text-[12px] font-semibold text-indigo-700">
                      {item.organization}
                      {item.credentialId ? ` · ID: ${item.credentialId}` : ""}
                    </div>
                    {item.description && (
                      <p className="mt-0.5 text-[12px] leading-snug text-slate-700">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-2.5 flex items-baseline gap-2 border-b border-slate-200 pb-1">
                <span
                  className="text-xs font-bold text-indigo-500"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  03
                </span>
                <h2
                  className="text-[15px] font-bold text-slate-900"
                  style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
                >
                  Selected Projects
                </h2>
              </div>

              <div className="space-y-3">
                {projects.map((repo) => (
                  <div
                    key={repo.id}
                    className="break-inside-avoid border-l-2 border-indigo-500 pl-3"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-slate-900">
                        {formatRepoTitle(repo.name)}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold text-indigo-700">
                        {repo.homepage && (
                          <>
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:underline"
                            >
                              Live
                            </a>
                            <span className="mx-1 text-slate-400">·</span>
                          </>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline"
                        >
                          Code
                        </a>
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-slate-700">
                      {repo.description}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {repo.language && (
                        <span className="rounded border border-indigo-100 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800">
                          {repo.language}
                        </span>
                      )}
                      {(repo.topics ?? []).slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-indigo-100 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <section>
              <h3
                className="mb-2 border-b-[1.5px] border-indigo-500 pb-1 text-[14px] font-bold text-slate-900"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Education
              </h3>
              <div className="space-y-2.5 text-[12px]">
                <div>
                  <div className="font-bold text-slate-900">
                    Open University of Sri Lanka
                  </div>
                  <div className="font-semibold text-indigo-700">
                    B.Sc. Computer Science, Chemistry & Physics
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Second-Year Undergraduate
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-900">
                    CASED Pvt Ltd, Vantharumoolai
                  </div>
                  <div className="font-semibold text-indigo-700">
                    Diploma in Information Technology
                  </div>
                  <div className="text-[11px] text-slate-600">Completed 2026</div>
                </div>
              </div>
            </section>

            <section>
              <h3
                className="mb-2 border-b-[1.5px] border-indigo-500 pb-1 text-[14px] font-bold text-slate-900"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Credentials
              </h3>
              <ul className="space-y-2 text-[11.5px]">
                {credentials.map((cred, idx) => (
                  <li
                    key={`${cred.title}-${idx}`}
                    className="relative pl-3 leading-snug text-slate-700"
                  >
                    <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <span className="block font-bold text-slate-900">
                      {cred.organization || cred.title}
                    </span>
                    <span>
                      {cred.organization ? cred.title : ""}
                      {cred.date ? ` (${cred.date})` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3
                className="mb-2 border-b-[1.5px] border-indigo-500 pb-1 text-[14px] font-bold text-slate-900"
                style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
              >
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-300 bg-white px-2 py-0.5 text-[10.5px] font-medium text-slate-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-[10.5px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            Open for Software & AI Internships
          </span>
          <span>Live portfolio: shakeeb-portfolio-azure.vercel.app</span>
        </footer>
      </article>
    </div>
  );
}