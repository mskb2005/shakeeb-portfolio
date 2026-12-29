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
  "01 / Initializing workspace",
  "02 / Building interface layout",
  "03 / Connecting live stack",
  "04 / Ready",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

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

    let rafId = 0;
    const start = performance.now();
    const totalMs = 7400;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / totalMs);
      // Smooth ease-out curve for the percentage counter
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const t1 = window.setTimeout(() => setStage(1), 1700);
    const t2 = window.setTimeout(() => setStage(2), 3600);
    const t3 = window.setTimeout(() => setStage(3), 5600);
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
      window.cancelAnimationFrame(rafId);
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
            opacity: 0.98,
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden bg-[#050609] px-5 py-6 text-zinc-100 select-none sm:px-10 sm:py-8"
        >
          {/* Clean subtle dot grid */}
          <motion.div
            initial={{ opacity: 0.14 }}
            animate={{ opacity: stage >= 3 ? 0.08 : 0.22 }}
            transition={{ duration: 1.2, ease: SMOOTH_EASE }}
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(161,161,170,0.28) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Smooth ambient spotlight */}
          <motion.div
            initial={{ opacity: 0.12, scale: 0.85 }}
            animate={{
              opacity: stage >= 3 ? 0.34 : 0.2,
              scale: stage >= 3 ? 1.1 : 1,
            }}
            transition={{ duration: 1.4, ease: SMOOTH_EASE }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-3xl sm:h-[480px] sm:w-[480px]"
          />

          {/* Top bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400 uppercase sm:text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-zinc-200">shakeeb.dev</span>
            </div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <span className="hidden text-zinc-500 sm:inline">SRI LANKA</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-emerald-300">
                {clock}
              </span>
            </div>
          </motion.div>

          {/* Center Card (fixed layout so nothing jumps) */}
          <div className="relative z-10 mx-auto w-full max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{
                opacity: 1,
                scale: 1,
                borderColor:
                  stage >= 3
                    ? "rgba(52, 211, 153, 0.35)"
                    : "rgba(255, 255, 255, 0.1)",
              }}
              transition={{ duration: 0.9, ease: SMOOTH_EASE }}
              className="relative overflow-hidden rounded-3xl border bg-[#090c12]/80 p-6 backdrop-blur-xl sm:p-9"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                {/* Left side */}
                <div className="md:col-span-7">
                  <div className="mb-4 inline-flex h-7 items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 text-[11px] font-mono text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={stage >= 3 ? "ready" : "loading"}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                      >
                        {stage >= 3 ? "Portfolio Ready" : "Loading Portfolio"}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Fixed-height title slot prevents sudden height jumps */}
                  <div className="relative flex min-h-[104px] flex-col justify-center sm:min-h-[116px]">
                    <AnimatePresence mode="wait">
                      {stage >= 2 ? (
                        <motion.div
                          key="real-title"
                          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                          transition={{ duration: 0.75, ease: SMOOTH_EASE }}
                        >
                          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                            Muhammad Shakeeb
                          </h1>
                          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
                            Full-Stack, Systems and AI Engineer
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="wireframe-title"
                          initial={{ opacity: 0.35 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
                          className="space-y-3"
                        >
                          <motion.div
                            initial={{ scaleX: 0.15 }}
                            animate={{ scaleX: stage >= 1 ? 1 : 0.45 }}
                            transition={{ duration: 1.1, ease: SMOOTH_EASE }}
                            className="h-8 w-4/5 origin-left rounded-lg bg-white/[0.07] sm:h-10"
                          />
                          <motion.div
                            initial={{ scaleX: 0.15 }}
                            animate={{ scaleX: stage >= 1 ? 1 : 0.35 }}
                            transition={{ duration: 1.2, delay: 0.1, ease: SMOOTH_EASE }}
                            className="h-4 w-3/5 origin-left rounded-md bg-white/[0.05]"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Smooth staggered stack pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {STACK_CHIPS.map((item, idx) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0.15, y: 6 }}
                        animate={{
                          opacity: stage >= 2 ? 1 : 0.2,
                          y: stage >= 2 ? 0 : 6,
                        }}
                        transition={{
                          duration: 0.55,
                          delay: stage >= 2 ? idx * 0.08 : 0,
                          ease: SMOOTH_EASE,
                        }}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-zinc-200"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Right architecture status card */}
                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-black/45 p-4 sm:p-5">
                    <div className="mb-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span>SYSTEM CHECK</span>
                      <span className="text-emerald-400">
                        {stage >= 3 ? "ONLINE" : "SYNCING"}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                      {["GitHub", "Next.js", "AI + DB"].map((node, i) => {
                        const active = stage >= i + 1;
                        return (
                          <motion.div
                            key={node}
                            animate={{
                              borderColor: active
                                ? "rgba(52, 211, 153, 0.45)"
                                : "rgba(255, 255, 255, 0.08)",
                              backgroundColor: active
                                ? "rgba(16, 185, 129, 0.08)"
                                : "rgba(255, 255, 255, 0.02)",
                              color: active ? "#ecfdf5" : "#71717a",
                            }}
                            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                            className="rounded-xl border px-2 py-2.5 text-center"
                          >
                            {node}
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 7.4, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div className="relative z-10 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="h-5 overflow-hidden text-xs font-mono text-zinc-400">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: SMOOTH_EASE }}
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
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-mono text-zinc-300 transition hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white"
            >
              Skip intro
            </button>
          </div>

          {/* Continuous silky bottom progress bar */}
          <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-white/5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 7.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;