"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STORAGE_KEY = "shakeeb_intro_circuit_v3";
const TOTAL_MS = 5000;
const EXIT_START_MS = 4450;
const TARGET_NAME = "MUHAMMAD SHAKEEB";
const SCRAMBLE_CHARS = "01/#<>[]{}+=*ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface CircuitNode {
  id: string;
  label: string;
  status: string;
  color: string;
  activateAt: number;
  x: number;
  y: number;
  path: string;
  dotStart: [number, number];
  dotEnd: [number, number];
}

const CIRCUIT_NODES: CircuitNode[] = [
  {
    id: "github",
    label: "GitHub API",
    status: "LIVE",
    color: "#38bdf8",
    activateAt: 700,
    x: 16,
    y: 20,
    path: "M 164 44 L 212 44 L 236 92 L 246 92",
    dotStart: [164, 44],
    dotEnd: [246, 92],
  },
  {
    id: "nextjs",
    label: "Next.js 16",
    status: "READY",
    color: "#818cf8",
    activateAt: 1550,
    x: 16,
    y: 152,
    path: "M 164 176 L 212 176 L 236 128 L 246 128",
    dotStart: [164, 176],
    dotEnd: [246, 128],
  },
  {
    id: "ai",
    label: "AI Guide",
    status: "ONLINE",
    color: "#c084fc",
    activateAt: 2400,
    x: 476,
    y: 20,
    path: "M 476 44 L 428 44 L 404 92 L 394 92",
    dotStart: [476, 44],
    dotEnd: [394, 92],
  },
  {
    id: "supabase",
    label: "Supabase DB",
    status: "SYNCED",
    color: "#34d399",
    activateAt: 3250,
    x: 476,
    y: 152,
    path: "M 476 176 L 428 176 L 404 128 L 394 128",
    dotStart: [476, 176],
    dotEnd: [394, 128],
  },
];

function getBootLine(elapsed: number): string {
  if (elapsed < 1000) return "booting architecture schematic...";
  if (elapsed < 2000) return "syncing live GitHub repositories...";
  if (elapsed < 3000) return "connecting Gemini + Groq AI guide...";
  if (elapsed < 3900) return "linking Supabase visitor diary...";
  return "system online, launching portfolio";
}

function getSriLankaTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [clock, setClock] = useState("");
  const [decodedName, setDecodedName] = useState(TARGET_NAME);
  const frameRef = useRef<number | null>(null);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setLeaving(true);
    window.setTimeout(() => {
      setVisible(false);
    }, 550);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setClock(getSriLankaTime());

    const clockTimer = window.setInterval(() => {
      setClock(getSriLankaTime());
    }, 1000);

    const start = performance.now();

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const ms = Math.min(now - start, TOTAL_MS);
      setElapsed(ms);

      // Decode MUHAMMAD SHAKEEB between 450ms and 2550ms
      const scrambleStart = 450;
      const scrambleEnd = 2550;
      if (ms <= scrambleStart) {
        const seed = Math.floor(ms / 55);
        const scrambled = TARGET_NAME.split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            return SCRAMBLE_CHARS[(idx * 7 + seed) % SCRAMBLE_CHARS.length];
          })
          .join("");
        setDecodedName(scrambled);
      } else if (ms < scrambleEnd) {
        const ratio = (ms - scrambleStart) / (scrambleEnd - scrambleStart);
        const lockedCount = Math.floor(ratio * TARGET_NAME.length);
        const seed = Math.floor(ms / 45);
        const nextText = TARGET_NAME.split("")
          .map((ch, idx) => {
            if (ch === " " || idx < lockedCount) return ch;
            return SCRAMBLE_CHARS[(idx * 11 + seed) % SCRAMBLE_CHARS.length];
          })
          .join("");
        setDecodedName(nextText);
      } else {
        setDecodedName(TARGET_NAME);
      }

      if (ms >= EXIT_START_MS) {
        finishIntro();
        return;
      }
      frameRef.current = window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearInterval(clockTimer);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [finishIntro]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  const progress = Math.min(100, Math.round((elapsed / EXIT_START_MS) * 100));
  const allOnline = elapsed >= 3700;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="circuit-preloader"
          initial={{ y: 0, opacity: 1 }}
          animate={
            leaving
              ? { y: "-100%", opacity: 0.96 }
              : { y: 0, opacity: 1 }
          }
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#050508] text-zinc-100 select-none"
        >
          {/* Subtle architectural blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(99,102,241,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.12) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Soft ambient center glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-700"
            style={{
              background: allOnline
                ? "radial-gradient(circle, rgba(52,211,153,0.18), rgba(56,189,248,0.08) 45%, transparent 70%)"
                : "radial-gradient(circle, rgba(99,102,241,0.2), rgba(56,189,248,0.07) 45%, transparent 70%)",
            }}
          />

          {/* Top HUD bar */}
          <div className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-wider text-zinc-400">
              <span
                className={`h-2 w-2 rounded-full ${
                  allOnline
                    ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                    : "animate-pulse bg-sky-400 shadow-[0_0_10px_#38bdf8]"
                }`}
              />
              <span>VALAICHENAI, LK</span>
              {clock && (
                <>
                  <span className="text-zinc-600">/</span>
                  <span className="text-zinc-300">{clock} UTC+5:30</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={finishIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
            >
              <span>Skip intro</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* Center circuit + decoded identity */}
          <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>Portfolio v3.0 Schematic</span>
            </div>

            <h1 className="min-h-[2.4rem] text-center font-mono text-2xl font-bold tracking-[0.14em] text-white sm:min-h-[3.2rem] sm:text-4xl md:text-5xl">
              {decodedName}
            </h1>

            <p className="mt-2 text-center text-xs tracking-wide text-zinc-400 sm:text-sm">
              Full-Stack Developer & AI Builder
            </p>

            {/* Live animated SVG circuit schematic */}
            <div className="mt-6 w-full max-w-[640px] sm:mt-8">
              <svg
                viewBox="0 0 640 220"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Live portfolio architecture schematic"
              >
                <defs>
                  <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Circuit traces + moving light packets */}
                {CIRCUIT_NODES.map((node, idx) => {
                  const isActive = elapsed >= node.activateAt;
                  return (
                    <g key={node.id}>
                      {/* Base trace */}
                      <path
                        d={node.path}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Animated draw-in colored trace */}
                      <motion.path
                        d={node.path}
                        fill="none"
                        stroke={node.color}
                        strokeOpacity={isActive ? 0.65 : 0.15}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.25 + idx * 0.2,
                          ease: "easeOut",
                        }}
                      />

                      {/* Traveling light pulse along trace */}
                      {isActive && (
                        <motion.path
                          d={node.path}
                          fill="none"
                          stroke={node.color}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray="18 140"
                          filter="url(#nodeGlow)"
                          initial={{ strokeDashoffset: 158 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{
                            duration: 1.25,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}

                      {/* Connection solder dots */}
                      <circle
                        cx={node.dotStart[0]}
                        cy={node.dotStart[1]}
                        r="3.2"
                        fill={isActive ? node.color : "#3f3f46"}
                      />
                      <circle
                        cx={node.dotEnd[0]}
                        cy={node.dotEnd[1]}
                        r="3.2"
                        fill={isActive ? node.color : "#3f3f46"}
                      />

                      {/* Outer node card */}
                      <rect
                        x={node.x}
                        y={node.y}
                        width="148"
                        height="48"
                        rx="12"
                        fill={isActive ? "rgba(18,18,28,0.95)" : "rgba(12,12,18,0.85)"}
                        stroke={isActive ? node.color : "rgba(255,255,255,0.14)"}
                        strokeOpacity={isActive ? 0.75 : 1}
                        strokeWidth={isActive ? 1.5 : 1}
                      />

                      {/* Node status dot */}
                      <circle
                        cx={node.x + 18}
                        cy={node.y + 24}
                        r="4"
                        fill={isActive ? node.color : "#52525b"}
                        filter={isActive ? "url(#nodeGlow)" : undefined}
                      />

                      {/* Node label */}
                      <text
                        x={node.x + 31}
                        y={node.y + 22}
                        fill="#f4f4f5"
                        fontSize="12.5"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>

                      {/* Node status text */}
                      <text
                        x={node.x + 31}
                        y={node.y + 37}
                        fill={isActive ? node.color : "#71717a"}
                        fontSize="9.5"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        letterSpacing="1.2"
                      >
                        {isActive ? node.status : "WAITING"}
                      </text>
                    </g>
                  );
                })}

                {/* Central shakeeb.dev core hub */}
                <g>
                  <motion.rect
                    x="246"
                    y="76"
                    width="148"
                    height="68"
                    rx="16"
                    fill="rgba(15,15,24,0.98)"
                    stroke={allOnline ? "#34d399" : "#6366f1"}
                    strokeWidth="2"
                    filter="url(#nodeGlow)"
                    animate={
                      allOnline
                        ? { scale: [1, 1.03, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.6 }}
                  />
                  <text
                    x="320"
                    y="106"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="15"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontWeight="700"
                  >
                    shakeeb.dev
                  </text>
                  <text
                    x="320"
                    y="126"
                    textAnchor="middle"
                    fill={allOnline ? "#34d399" : "#a5b4fc"}
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="1.6"
                  >
                    {allOnline ? "SYSTEM ONLINE" : "INITIALIZING"}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Bottom status & continuous progress bar */}
          <div className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-7 sm:px-8">
            <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span className="truncate pr-4">{getBootLine(elapsed)}</span>
              <span className="shrink-0 font-semibold text-white">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;