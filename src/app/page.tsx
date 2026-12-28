"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Clock,
  Code2,
  Command,
  Copy,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { BentoCard } from "./components/BentoCard";
import { CommandMenu } from "./components/CommandMenu";
import { GitHubCard } from "./components/GitHubCard";
import { AiAssistantCard } from "./components/AiAssistantCard";
import { UpdatesCard } from "./components/UpdatesCard";
import { ProjectImage } from "./components/ProjectImage";
import { ContactFooter } from "./components/ContactFooter";
import {
  credentials,
  internships,
  profile,
  ProjectCategory,
  projects,
  techStack,
} from "./data/portfolio";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
    </svg>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [imgError, setImgError] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-US", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  function copyEmail() {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Navbar */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
          <span className="font-mono text-sm font-semibold text-zinc-100">
            shakeeb.dev
          </span>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-zinc-400 sm:flex">
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#stack" className="transition hover:text-white">
            Stack
          </a>
          <a href="#ai-assistant" className="text-indigo-400 transition hover:text-indigo-300">
            Ask AI
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCmdOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-indigo-500 hover:text-white"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Ctrl K</span>
          </button>

          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-indigo-500 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Hero Intro Card */}
        <BentoCard className="md:col-span-8" delay={0.05}>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {profile.status}
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Hi, I&apos;m {profile.name}.
                </h1>
                <p className="mt-1 text-lg font-medium text-indigo-400">
                  {profile.role}
                </p>
              </div>

              <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {profile.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  <Mail className="h-4 w-4" />
                  Get in touch
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Profile Photo Slot */}
            <div className="shrink-0">
              {!imgError ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  onError={() => setImgError(true)}
                  className="h-24 w-24 rounded-2xl border border-zinc-700 object-cover sm:h-28 sm:w-28"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-950/60 text-2xl font-bold text-indigo-300 sm:h-28 sm:w-28">
                  MS
                </div>
              )}
            </div>
          </div>
        </BentoCard>

        {/* Live Clock + Hero AI Spotlight Card */}
        <BentoCard className="md:col-span-4" delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                <Clock className="h-4 w-4 text-indigo-400" />
                Local Time ({profile.location})
              </div>
              <p className="mt-3 font-mono text-2xl font-bold text-white">
                {localTime || "--:--:--"}
              </p>
              <p className="mt-1 text-xs text-zinc-500">UTC+5:30</p>
            </div>

            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/30 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Gemini AI Built-In
                </span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                Ask my live AI assistant about any of my GitHub projects,
                internships, or tech stack.
              </p>
              <a
                href="#ai-assistant"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-500"
              >
                Chat With My AI
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </BentoCard>

        {/* Projects Header + Filter */}
        <div
          id="projects"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 md:col-span-12"
        >
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-indigo-400" />
            <h2 className="text-xl font-semibold text-white">
              Featured Engineering Work
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950 p-1 text-xs font-medium">
            {(
              [
                { id: "all", label: "All Work" },
                { id: "web-ai", label: "Web & AI" },
                { id: "systems", label: "C11 Systems" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  filter === tab.id
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Cards */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="md:col-span-6"
            >
              <BentoCard className="h-full" delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                        {project.highlight}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
                          aria-label={`${project.title} GitHub`}
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ProjectImage src={project.image} alt={project.title} />

                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                    >
                      Read Case Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </BentoCard>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Internships Card */}
        <BentoCard className="md:col-span-6" delay={0.15}>
          <div id="experience" className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Briefcase className="h-4 w-4 text-indigo-400" />
              Internships & Experience
            </div>

            <div className="space-y-3">
              {internships.map((item) => (
                <div
                  key={item.company}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-zinc-100">{item.company}</p>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-indigo-300">{item.role}</p>
                  <p className="mt-1 text-xs text-zinc-400">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>

        {/* Tech Stack & Credentials Card */}
        <BentoCard className="md:col-span-6" delay={0.2}>
          <div id="stack" className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Code2 className="h-4 w-4 text-indigo-400" />
                Tech Stack
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {techStack.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-indigo-500/60 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Award className="h-4 w-4 text-indigo-400" />
                Communities & Credentials
              </div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BentoCard>

        {/* Live GitHub Activity Card */}
        <div className="md:col-span-12">
          <GitHubCard />
        </div>
        <div className="md:col-span-12">
  <UpdatesCard />
</div>
        {/* Gemini AI Assistant Card */}
        <AiAssistantCard />

        {/* Contact & Footer */}
        <ContactFooter />
      </div>

      <CommandMenu
        open={cmdOpen}
        setOpen={setCmdOpen}
        onCopyEmail={copyEmail}
      />
    </main>
  );
}