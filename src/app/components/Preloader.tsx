"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STACK_CHIPS = [
  "Next.js",
  "TypeScript",
  "C11",
  "Supabase",
  "Gemini",
  "Groq",
];

const STAGE_LABELS = [
  "01 / Locking blueprint grid",
  "02 / Sketching hero layout",
  "03 / Mounting core stack",
  "04 / System online",
];

function getSriLankaTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState("UTC+5:30");

  const dismiss = () => {
    try {
      sessionStorage.setItem("shakeeb_v3_blueprint_seen", "1");
    } catch {
      // Ignore storage restrictions
    }
    document.body.style.overflow = "";
    setVisible(false);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem("shakeeb_v3_blueprint_seen") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Continue normally
    }

    document.body.style.overflow = "hidden";
    setClock(getSriLankaTime());

    const clockTimer = window.setInterval(() => {
      setClock(getSriLankaTime());
    }, 1000);

    const start = Date.now();
    const duration = 7400;

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
    }, 60);

    const t1 = window.setTimeout(() => setStage(1), 2000);
    const t2 = window.setTimeout(() => setStage(2), 4000);
    const t3 = window.setTimeout(() => setStage(3), 6000);
    const tDone = window.setTimeout(() => {
      setProgress(100);
      dismiss();
    }, 8000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="blueprint-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#06070a] px-5 py-6 text-zinc-100 select-none sm:px-10 sm:py-8"
        >
          {/* Blueprint grid */}
          <motion.div
            initial={{ opacity: 0.15 }}
            animate={{ opacity: stage >= 3 ? 0.1 : 0.35 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(52,211,153,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.12) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Soft center glow */}
          <motion.div
            animate={{
              opacity: stage >= 3 ? 0.42 : 0.2,
              scale: stage >= 3 ? 1.15 : 0.95,
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-3xl sm:h-[460px] sm:w-[460px]"
          />

          {/* Top HUD bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400 uppercase sm:text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-zinc-200">shakeeb.dev</span>
              <span className="hidden text-zinc-600 sm:inline">/ v3 blueprint</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="hidden text-zinc-500 sm:inline">SRI LANKA</span>
              <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                {clock}
              </span>
            </div>
          </div>

          {/* Center Blueprint Frame */}
          <div className="relative z-10 mx-auto w-full max-w-4xl">
            <motion.div
              animate={{
                borderColor:
                  stage >= 3
                    ? "rgba(52, 211, 153, 0.45)"
                    : "rgba(255, 255, 255, 0.14)",
                backgroundColor:
                  stage >= 3
                    ? "rgba(9, 13, 18, 0.88)"
                    : "rgba(9, 13, 18, 0.35)",
              }}
              transition={{ duration: 0.7 }}
              className="relative rounded-2xl border p-5 backdrop-blur-md sm:p-8"
            >
              {/* Corner registration marks */}
              <span className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-emerald-400" />
              <span className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-emerald-400" />
              <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-emerald-400" />
              <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-emerald-400" />

              {/* Inner 2-column wireframe matching HeroSection */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                {/* Left column */}
                <div className="space-y-4 md:col-span-7">
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    animate={{
                      opacity: stage >= 1 ? 1 : 0.35,
                      width: stage >= 1 ? "auto" : "120px",
                    }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex h-7 items-center gap-2 overflow-hidden rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 text-[11px] font-mono text-emerald-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="whitespace-nowrap">
                      {stage >= 3 ? "Ready to explore" : "Drafting hero frame"}
                    </span>
                  </motion.div>

                  {/* Wireframe headline morphing into real name */}
                  <div className="space-y-2.5">
                    {stage >= 3 ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                      >
                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                          Muhammad Shakeeb
                        </h1>
                        <p className="mt-2 text-sm text-zinc-400 sm:text-base">
                          Full-Stack, Systems and AI Portfolio
                        </p>
                      </motion.div>
                    ) : (
                      <>
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: stage >= 1 ? 1 : 0.35 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-7 w-4/5 origin-left rounded-md border border-dashed border-white/20 bg-white/[0.04] sm:h-9"
                        />
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: stage >= 1 ? 1 : 0.25 }}
                          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                          className="h-4 w-3/5 origin-left rounded border border-dashed border-white/15 bg-white/[0.03]"
                        />
                      </>
                    )}
                  </div>

                  {/* Stack chips snapping in at Stage 2 */}
                  <div className="flex min-h-[34px] flex-wrap gap-2 pt-2">
                    {STACK_CHIPS.map((item, idx) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={
                          stage >= 2
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0.15, y: 0, scale: 0.95 }
                        }
                        transition={{
                          duration: 0.38,
                          delay: stage >= 2 ? idx * 0.09 : 0,
                          ease: "easeOut",
                        }}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-zinc-200"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Right live panel wireframe */}
                <div className="md:col-span-5">
                  <motion.div
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: stage >= 1 ? 1 : 0.25 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-xl border border-white/10 bg-black/40 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span>LIVE ARCH</span>
                      <span className="text-emerald-400">
                        {stage >= 3 ? "CONNECTED" : "SYNCING"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      {["GitHub", "Next.js", "AI + DB"].map((node, i) => (
                        <motion.div
                          key={node}
                          animate={{
                            borderColor:
                              stage >= i + 1
                                ? "rgba(52, 211, 153, 0.55)"
                                : "rgba(255, 255, 255, 0.12)",
                            color: stage >= i + 1 ? "#ecfdf5" : "#71717a",
                          }}
                          transition={{ duration: 0.4 }}
                          className="flex-1 rounded-lg border bg-white/[0.03] px-2 py-2.5 text-center"
                        >
                          {node}
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <motion.div
                        animate={{ width: stage >= 1 ? "92%" : "30%" }}
                        transition={{ duration: 0.8 }}
                        className="h-2 rounded-full bg-white/10"
                      />
                      <motion.div
                        animate={{ width: stage >= 2 ? "68%" : "20%" }}
                        transition={{ duration: 0.8 }}
                        className="h-2 rounded-full bg-emerald-400/25"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom status + progress + skip */}
          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="h-5 overflow-hidden text-xs font-mono text-emerald-300/90">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {STAGE_LABELS[stage]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-1 font-mono text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
                {String(progress).padStart(2, "0")}
                <span className="ml-0.5 text-lg text-emerald-400">%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="w-fit rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-mono tracking-wide text-zinc-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white"
            >
              Skip intro
            </button>
          </div>

          {/* Slim bottom progress line */}
          <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.15, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;