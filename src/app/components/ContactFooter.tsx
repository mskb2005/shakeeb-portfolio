"use client";

import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { BentoCard } from "./BentoCard";
import { profile } from "../data/portfolio";

export function ContactFooter() {
  return (
    <>
      <BentoCard className="md:col-span-12" delay={0.28}>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-indigo-400">
              Let&apos;s Build Something Together
            </p>
            <h2 className="text-2xl font-bold text-white">
              Looking for a motivated Software or AI Intern?
            </h2>
            <p className="max-w-xl text-sm text-zinc-400">
              I am open to software engineering, full-stack, and AI internship
              roles. Reach out by email or grab my latest CV below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-indigo-500 hover:text-white"
            >
              <FileText className="h-4 w-4 text-indigo-400" />
              View Resume (PDF)
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </BentoCard>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900 px-2 pt-6 pb-8 text-xs text-zinc-500 md:col-span-12">
        <p>© 2026 {profile.name}. Built with Next.js, Tailwind CSS, and Gemini AI.</p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-zinc-200"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-zinc-200"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="transition hover:text-zinc-200"
          >
            {profile.email}
          </a>
        </div>
      </footer>
    </>
  );
}