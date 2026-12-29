"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Feather, Sparkles } from "lucide-react";

type DiaryEntry = {
  id: string | number;
  name: string;
  role?: string | null;
  message: string;
  created_at: string;
};

export function GuestbookCard() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    fetch("/api/guestbook", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.entries)
          ? data.entries
          : [];
        setEntries(list);
      })
      .catch(() => {});
  }, []);

  const latest = entries[0];

  return (
    <section id="guestbook" className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/80 p-6 backdrop-blur-md transition hover:border-emerald-400/40 sm:p-8"
      >
        {/* Subtle spotlight glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl transition duration-500 group-hover:bg-emerald-500/25" />

        <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          {/* Left invitation */}
          <div className="md:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono tracking-wider text-emerald-300 uppercase">
              <Feather className="h-3.5 w-3.5" />
              <span>Visitor Diary</span>
              <span className="text-emerald-400/60">/</span>
              <span>{entries.length} {entries.length === 1 ? "entry" : "entries"}</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Leave a page in my public diary
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-400">
              Share what you think about my portfolio, introduce yourself, or
              read stories left by other visitors on a dedicated logbook page.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/guestbook"
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-gradient-to-r from-violet-600/85 via-fuchsia-600/80 to-amber-500/85 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(217,70,239,0.35)] transition hover:brightness-110"
              >
                <BookOpen className="h-4 w-4 text-amber-200 drop-shadow-[0_0_8px_rgba(253,224,71,0.95)]" />
                <span>Open Visitor Diary</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="text-xs font-mono text-zinc-500">
                Dedicated page / Live PostgreSQL
              </span>
            </div>
          </div>

          {/* Right latest-note teaser */}
          <div className="md:col-span-5">
            <Link
              href="/guestbook"
              className="block rounded-2xl border border-white/10 bg-[#090d12] p-5 transition hover:border-emerald-400/35"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 27px, rgba(255,255,255,0.035) 28px)",
              }}
            >
              <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  Latest entry
                </span>
                <span>
                  {latest
                    ? new Date(latest.created_at).toLocaleDateString()
                    : "Open"}
                </span>
              </div>

              {latest ? (
                <>
                  <p className="line-clamp-3 text-sm leading-7 text-zinc-200">
                    “{latest.message}”
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                    <span className="font-semibold text-white">{latest.name}</span>
                    <span className="text-emerald-300">Read all pages</span>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm leading-7 text-zinc-300">
                    “The first page is waiting for you. Drop a note about
                    yourself or your impression of the site.”
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                    <span className="text-zinc-500">Be the first to sign</span>
                    <span className="text-emerald-300">Write now</span>
                  </div>
                </>
              )}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default GuestbookCard;