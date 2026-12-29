"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Feather,
  Flame,
  Heart,
  Search,
  Send,
  Sparkles,
  User,
} from "lucide-react";

type DiaryEntry = {
  id: string | number;
  name: string;
  role?: string | null;
  message: string;
  created_at: string;
};

const ROLES = ["Recruiter", "Developer", "Student", "Designer", "Friend"] as const;

const VIBES = [
  { id: "Inspired", label: "Inspired", icon: Sparkles },
  { id: "Impressed", label: "Impressed", icon: Flame },
  { id: "Curious", label: "Curious", icon: Compass },
  { id: "Saying Hi", label: "Saying Hi", icon: Heart },
] as const;

const PROMPT_IDEAS = [
  "Loved the blueprint intro and clean dark layout.",
  "Stopped by to check out your C11 and AI projects.",
  "Fellow developer here, wishing you the best for your internships.",
  "Really like how everything syncs live from GitHub and Supabase.",
];

function parseMeta(rawRole?: string | null) {
  if (!rawRole) return { role: "Visitor", vibe: "", from: "" };
  const parts = rawRole
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean);
  return {
    role: parts[0] || "Visitor",
    vibe: parts[1] || "",
    from: parts[2] || "",
  };
}

export default function GuestbookDiaryPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("Developer");
  const [selectedVibe, setSelectedVibe] = useState<string>("Inspired");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [query, setQuery] = useState("");

  const loadEntries = async () => {
    try {
      const res = await fetch("/api/guestbook", { cache: "no-store" });
      const data = await res.json();
      const list = Array.isArray(data)
        ? data
        : Array.isArray(data?.entries)
        ? data.entries
        : [];
      setEntries(list);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !message.trim()) {
      setStatus({ type: "err", text: "Please enter your name and a short note." });
      return;
    }

    setSubmitting(true);
    try {
      const packedRole = [selectedRole, selectedVibe, location.trim()]
        .filter(Boolean)
        .join(" | ");

      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          role: packedRole,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "err",
          text: data?.error || "Could not save your diary note.",
        });
        return;
      }

      setName("");
      setLocation("");
      setMessage("");
      setStatus({ type: "ok", text: "Your note is now in the diary." });
      await loadEntries();
    } catch {
      setStatus({ type: "err", text: "Network error while saving note." });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const meta = parseMeta(entry.role);
      const matchesRole =
        activeFilter === "All" ||
        meta.role.toLowerCase() === activeFilter.toLowerCase();
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        entry.name.toLowerCase().includes(q) ||
        entry.message.toLowerCase().includes(q) ||
        (entry.role || "").toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [entries, activeFilter, query]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#06070a] px-4 pt-8 pb-28 text-zinc-100 sm:px-6 lg:px-8">
      {/* Subtle notebook dot grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(161,161,170,0.3) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient top glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-mono text-zinc-300 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{entries.length} diary entries</span>
          </div>
        </div>

        {/* Hero header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-emerald-400 uppercase">
            <Feather className="h-3.5 w-3.5" />
            <span>Visitor Diary / Open Logbook</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Leave a page in my diary
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Tell me what you think of the portfolio, share a bit about yourself,
            or drop a quick hello. Every note is saved live in PostgreSQL so
            future visitors can read your story too.
          </p>
        </motion.header>

        {/* Composer + Live Diary Card Preview */}
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl border border-white/10 bg-zinc-950/80 p-5 backdrop-blur-md sm:p-6 lg:col-span-7"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Write your entry</h2>
              <span className="text-[11px] font-mono text-zinc-500">
                {message.length} / 280
              </span>
            </div>

            {/* Name + City */}
            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-mono text-zinc-400 uppercase">
                  Your name *
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amina, Alex, Zainab"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-emerald-400/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-mono text-zinc-400 uppercase">
                  City or company (optional)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Colombo, Remote, Tech Corp"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-emerald-400/50"
                />
              </div>
            </div>

            {/* Role pills */}
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-mono text-zinc-400 uppercase">
                Who are you?
              </label>
              <div className="flex flex-wrap gap-2">
                {ROLES.map((role) => {
                  const active = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vibe pills */}
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-mono text-zinc-400 uppercase">
                First impression
              </label>
              <div className="flex flex-wrap gap-2">
                {VIBES.map(({ id, label, icon: Icon }) => {
                  const active = selectedVibe === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedVibe(id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message textarea */}
            <div className="mb-3">
              <label className="mb-1.5 block text-[11px] font-mono text-zinc-400 uppercase">
                Your note about my site or yourself *
              </label>
              <textarea
                rows={4}
                maxLength={280}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick thought, feedback, or introduce yourself..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-zinc-500 outline-none transition focus:border-emerald-400/50"
              />
            </div>

            {/* Quick starter prompts */}
            <div className="mb-5">
              <div className="mb-1.5 text-[11px] font-mono text-zinc-500">
                Need an idea? Tap a starter:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROMPT_IDEAS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => setMessage(idea)}
                    className="rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1 text-left text-[11px] text-zinc-400 transition hover:border-emerald-400/35 hover:text-zinc-200"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            {status && (
              <div
                className={`mb-4 rounded-xl border px-3.5 py-2 text-xs ${
                  status.type === "ok"
                    ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Saving entry..." : "Add to Visitor Diary"}
            </button>
          </motion.form>

          {/* Live Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-zinc-950/90 p-5 backdrop-blur-md sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="mb-4 flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase">
                <span>Live Diary Preview</span>
                <span>Today</span>
              </div>

              <div
                className="rounded-xl border border-emerald-400/25 bg-[#090d12] p-5"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(transparent, transparent 27px, rgba(255,255,255,0.04) 28px)",
                }}
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                    {selectedRole}
                  </span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-mono text-cyan-200">
                    {selectedVibe}
                  </span>
                </div>

                <p className="min-h-[84px] text-sm leading-7 text-zinc-200">
                  “
                  {message.trim() ||
                    "Your note will appear right here as you type..."}
                  ”
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <div className="flex items-center gap-2 font-medium text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <User className="h-3.5 w-3.5" />
                    </span>
                    <span>{name.trim() || "Your Name"}</span>
                  </div>
                  <span className="text-zinc-500">
                    {location.trim() || "Visitor"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-400">
              This logbook is public and permanent. Want to discuss a project or
              internship privately instead?{" "}
              <Link
                href="/#contact"
                className="font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
              >
                Use the private contact form
              </Link>
              .
            </div>
          </motion.div>
        </div>

        {/* Filter + Search Bar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", ...ROLES].map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "border-white/40 bg-white text-zinc-950"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search diary notes..."
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-3 pl-8 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-400/40"
            />
          </div>
        </div>

        {/* Diary Entries Wall */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-36 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
              />
            ))}
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center text-sm text-zinc-400">
            No matching diary notes yet. Be the first to write a page above.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredEntries.map((entry, idx) => {
                const meta = parseMeta(entry.role);
                return (
                  <motion.article
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    whileHover={{ y: -3 }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/75 p-5 transition hover:border-emerald-400/35"
                  >
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                            {meta.role}
                          </span>
                          {meta.vibe && (
                            <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-mono text-cyan-200">
                              {meta.vibe}
                            </span>
                          )}
                        </div>

                        <time className="text-[11px] font-mono text-zinc-500">
                          {new Date(entry.created_at).toLocaleDateString()}
                        </time>
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-200">
                        “{entry.message}”
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <span className="font-semibold text-white">{entry.name}</span>
                      {meta.from && (
                        <span className="text-zinc-500">{meta.from}</span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}