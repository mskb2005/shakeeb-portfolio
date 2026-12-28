"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const SESSION_KEY = "shakeeb_intro_seen";
const TOTAL_DURATION = 8000;

const PHASES = [
  { time: 0, text: "Waking up the AI core..." },
  { time: 2600, text: "Syncing live GitHub & credentials..." },
  { time: 5400, text: "Shakeeb's AI portfolio is ready." },
];

const STATUS_ITEMS = [
  { label: "GitHub", delay: 1800 },
  { label: "Sheet", delay: 3900 },
  { label: "Gemini AI", delay: 6000 },
];

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [activeDots, setActiveDots] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Proceed gracefully if sessionStorage is unavailable
    }

    setVisible(true);
    document.body.style.overflow = "hidden";

    const phaseTimers = PHASES.slice(1).map((phase, idx) =>
      window.setTimeout(() => setPhaseIndex(idx + 1), phase.time)
    );

    const dotTimers = STATUS_ITEMS.map((item, idx) =>
      window.setTimeout(() => setActiveDots(idx + 1), item.delay)
    );

    const startTime = Date.now();
    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / (TOTAL_DURATION - 250)) * 100));
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(progressTimer);
      }
    }, 45);

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
    }, TOTAL_DURATION);

    return () => {
      document.body.style.overflow = "";
      phaseTimers.forEach((t) => window.clearTimeout(t));
      dotTimers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(progressTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  const handleSkip = () => {
    document.body.style.overflow = "";
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ai-orb-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(10px)",
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-zinc-100"
        >
          {/* Subtle dot grid texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Ambient center glow */}
          <motion.div
            initial={{ opacity: 0.25, scale: 0.85 }}
            animate={{ opacity: [0.25, 0.55, 0.32, 0.5], scale: [0.85, 1.15, 0.96, 1.05] }}
            transition={{ duration: 4.8, ease: "easeInOut" }}
            className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-indigo-600/25 blur-[115px]"
          />

          {/* Brand label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 mb-8 text-[11px] font-medium uppercase tracking-[0.38em] text-zinc-400"
          >
            Muhammad Shakeeb
          </motion.p>

          {/* Centerpiece AI Orb */}
          <div className="relative z-10 mb-9 flex h-44 w-44 items-center justify-center">
            {/* Expanding pulse rings */}
            <motion.span
              initial={{ scale: 0.7, opacity: 0.7 }}
              animate={{ scale: 1.85, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="absolute h-28 w-28 rounded-full border border-indigo-400/50"
            />
            <motion.span
              initial={{ scale: 0.7, opacity: 0.5 }}
              animate={{ scale: 2.15, opacity: 0 }}
              transition={{
                duration: 1.8,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute h-28 w-28 rounded-full border border-sky-400/35"
            />

            {/* Outer rotating dashed orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
              className="absolute h-40 w-40 rounded-full border border-dashed border-indigo-400/35"
            />

            {/* Counter-rotating glowing arc ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              className="absolute h-32 w-32 rounded-full p-[1.5px]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, #818cf8 110deg, #38bdf8 200deg, transparent 300deg)",
              }}
            >
              <div className="h-full w-full rounded-full bg-[#050507]/90" />
            </motion.div>

            {/* Inner glowing glass core */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.92, 1.05, 0.94], opacity: 1 }}
              transition={{
                opacity: { duration: 0.5 },
                scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative flex h-22 w-22 items-center justify-center rounded-full border border-white/15 shadow-[0_0_60px_rgba(99,102,241,0.55)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(165, 180, 252, 0.55), rgba(79, 70, 229, 0.45) 45%, rgba(15, 23, 42, 0.92) 95%)",
              }}
            >
              <Sparkles className="h-7 w-7 text-indigo-100 drop-shadow-[0_0_12px_rgba(199,210,254,0.9)]" />
            </motion.div>
          </div>

          {/* Animated phase greeting */}
          <div className="relative z-10 flex min-h-[34px] items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={phaseIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="text-lg font-medium tracking-tight text-zinc-100 sm:text-xl"
              >
                {PHASES[phaseIndex].text}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Progress hairline + percentage */}
          <div className="relative z-10 mt-6 w-60">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-800/90">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-[width] duration-75 ease-linear"
              />
            </div>
            <p className="mt-2 text-center font-mono text-[11px] text-zinc-500">
              {progress}%
            </p>
          </div>

          {/* Live sync indicators */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium tracking-wide text-zinc-500">
            {STATUS_ITEMS.map((item, idx) => {
              const ready = idx < activeDots;
              return (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-1.5 transition-colors duration-300 ${
                    ready ? "text-zinc-200" : "text-zinc-600"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      ready
                        ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                        : "bg-zinc-700"
                    }`}
                  />
                  {item.label}
                </span>
              );
            })}
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-6 right-6 z-10 rounded-full border border-zinc-800/80 bg-zinc-900/60 px-3.5 py-1.5 text-[11px] font-medium text-zinc-400 backdrop-blur transition hover:border-indigo-500/50 hover:text-zinc-100"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;