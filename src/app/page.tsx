"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Command,
  Compass,
  Copy,
  FileText,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { CommandMenu } from "./components/CommandMenu";
import { LiveFeaturedWork } from "./components/LiveFeaturedWork";
import { UpdatesCard } from "./components/UpdatesCard";
import { LiveTechStack } from "./components/LiveTechStack";
import { GitHubCard } from "./components/GitHubCard";
import { ContactForm } from "./components/ContactForm";
import { ContactFooter } from "./components/ContactFooter";
import { AIGuide, openAIGuide } from "./components/AIGuide";

const EMAIL = "mgmshakeeb2005@gmail.com";
const GITHUB_URL = "https://github.com/mskb2005";
const LINKEDIN_URL = "https://www.linkedin.com/in/mskb2005";

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export default function Home() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("--:--:--");
  const [heroPrompt, setHeroPrompt] = useState("");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function copyEmail() {
    void navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleHeroAsk(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = heroPrompt.trim();
    if (!trimmed) {
      openAIGuide();
      return;
    }
    openAIGuide({ prompt: trimmed, mode: "recruiter" });
    setHeroPrompt("");
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100">
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60rem 40rem at 50% -10%, rgba(99, 102, 241, 0.16), transparent 65%), radial-gradient(45rem 35rem at 85% 35%, rgba(56, 189, 248, 0.08), transparent 65%)",
        }}
      />

      {/* Clean Top Navbar with Resume */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-zinc-950/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            <span>shakeeb.dev</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#updates" className="transition hover:text-white">
              Experience
            </a>
            <a href="#github" className="transition hover:text-white">
              Open Source
            </a>
            <Link
              href="/resume"
              className="font-semibold text-indigo-300 transition hover:text-indigo-200"
            >
              Resume
            </Link>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1.5 text-[11px] text-zinc-400 transition hover:text-white sm:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>Ctrl K</span>
            </button>

            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1.5 text-[11px] font-medium text-indigo-300 transition hover:bg-indigo-500/20 md:hidden"
            >
              <FileText className="h-3 w-3" />
              <span>Resume</span>
            </Link>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1.5 text-[11px] text-zinc-300 transition hover:border-white/20 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span className="hidden sm:inline">Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-5 pb-32 pt-12 sm:px-8 md:space-y-32 md:pt-16">
        {/* HERO SECTION */}
        <section id="hero" className="scroll-mt-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Intro */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6 lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                <span>Open to Software & AI Internships</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                  Hi, I'm Muhammad Shakeeb.
                </h1>
                <p className="text-lg font-medium text-indigo-400 sm:text-xl">
                  Full-Stack & AI Developer
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Building AI-powered Next.js web apps and reliable ISO C11
                  systems while studying Computer Science at the Open University
                  of Sri Lanka.
                </p>
              </div>

              {/* Action buttons including Resume right at the top */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume</span>
                </Link>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Get in touch</span>
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <GitHubMark />
                  <span>GitHub</span>
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <LinkedInMark />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>

            {/* Right Portrait + Live Sri Lanka Clock */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end"
            >
              <div className="relative h-44 w-44 overflow-hidden rounded-3xl border border-white/15 bg-zinc-900 shadow-2xl shadow-indigo-950/30 sm:h-52 sm:w-52">
                <img
                  src="/images/shakeeb.jpg"
                  alt="Muhammad Shakeeb"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/60 px-3.5 py-2 text-xs text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-indigo-400" />
                <span className="font-mono text-zinc-200">{localTime}</span>
                <span className="text-zinc-500">Sri Lanka (UTC+5:30)</span>
              </div>
            </motion.div>
          </div>

          {/* Centerpiece: Glowing AI Guide Bar + 20s Tour */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-12 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/50 via-zinc-900/70 to-sky-950/40 p-4 shadow-2xl shadow-indigo-950/25 backdrop-blur-md sm:p-5"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2.5 text-xs font-medium text-indigo-300">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span>
                  My live AI guide is synced with GitHub & Google Sheets.
                  Ask anything or take a quick tour.
                </span>
              </div>

              <button
                type="button"
                onClick={() => openAIGuide({ tour: true })}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/25"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Take the 20s Tour</span>
              </button>
            </div>

            <form
              onSubmit={handleHeroAsk}
              className="mt-3.5 flex flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="text"
                value={heroPrompt}
                onChange={(e) => setHeroPrompt(e.target.value)}
                placeholder="Ask my AI: Why hire Shakeeb? Show his C11 work. Explain his portfolio..."
                className="flex-1 rounded-xl border border-white/10 bg-zinc-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-indigo-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                <Send className="h-4 w-4" />
                <span>Ask AI Guide</span>
              </button>
            </form>
          </motion.div>
        </section>

        {/* 01 / FEATURED WORK (One project at a time) */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
                01 / Featured Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Selected Engineering Projects
              </h2>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
              Synced from GitHub Stars
            </span>
          </div>

          <LiveFeaturedWork />
        </section>

        {/* 02 / EXPERIENCE, CERTIFICATES & CREDENTIALS (Single live source) */}
        <section id="updates" className="scroll-mt-24 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              02 / Experience & Credentials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Internships, Certificates & Badges
            </h2>
          </div>

          <UpdatesCard />
        </section>

        {/* 03 / TECH STACK & OPEN SOURCE ARCHIVE */}
        <section id="github" className="scroll-mt-24 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              03 / Open Source & Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live GitHub Activity
            </h2>
          </div>

          <div className="space-y-6">
            <LiveTechStack />
            <GitHubCard />
          </div>
        </section>

        {/* 04 / CONTACT */}
        <section id="contact" className="scroll-mt-24 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              04 / Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let's Build Something Together
            </h2>
          </div>

          <ContactForm />
          <ContactFooter />
        </section>
      </main>

      {/* Command Menu (Ctrl+K) */}
      <CommandMenu
        open={cmdOpen}
        setOpen={setCmdOpen}
        onCopyEmail={copyEmail}
      />

      {/* Living Scroll-Aware AI Portfolio Guide */}
      <AIGuide />
    </div>
  );
}