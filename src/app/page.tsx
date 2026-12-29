"use client";
import { ScrollReveal } from "./components/ScrollReveal";

import HeroSection from "./components/HeroSection";
import GuestbookCard from "./components/GuestbookCard";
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
            <Link href="/guestbook" className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/15 to-amber-500/20 px-2.5 py-1.5 text-[11px] font-medium text-amber-200 shadow-[0_0_14px_rgba(245,158,11,0.22)] transition hover:border-amber-300/80 md:hidden"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)]"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span>Diary</span></Link>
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
          <Link href="/guestbook" className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/15 to-amber-500/20 px-2.5 py-1.5 text-[11px] font-medium text-amber-200 shadow-[0_0_14px_rgba(245,158,11,0.22)] transition hover:border-amber-300/80 md:hidden"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)]"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span>Diary</span></Link>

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
        <HeroSection />

        {/* 01 / FEATURED WORK (One project at a time) */}
        <ScrollReveal><section id="projects" className="scroll-mt-24 space-y-8">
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
        </section></ScrollReveal>

        {/* 02 / EXPERIENCE, CERTIFICATES & CREDENTIALS (Single live source) */}
        <ScrollReveal><section id="updates" className="scroll-mt-24 space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              02 / Experience & Credentials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Internships, Certificates & Badges
            </h2>
          </div>

          <UpdatesCard />
        </section></ScrollReveal>

        {/* 03 / TECH STACK & OPEN SOURCE ARCHIVE */}
        <ScrollReveal><section id="github" className="scroll-mt-24 space-y-8">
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
        </section></ScrollReveal>

        {/* 04 / CONTACT */}
        <GuestbookCard />

        <ScrollReveal><section id="contact" className="scroll-mt-24 space-y-8">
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
        </section></ScrollReveal>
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
