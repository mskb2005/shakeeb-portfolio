"use client";

import { motion } from "framer-motion";
import { Cpu, Database, GitBranch } from "lucide-react";

export function LiveArchFlow() {
  return (
    <div className="w-full max-w-full overflow-hidden rounded-xl border border-white/10 bg-black/40 px-2 py-2.5 sm:px-4 sm:py-3.5">
      <div className="flex w-full items-center justify-between gap-1 sm:gap-2">
        {/* Node 1: GitHub */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-lg sm:flex-row sm:gap-1.5 border border-sky-400/25 bg-zinc-900/90 px-1.5 py-1.5 text-[10px] leading-none font-mono text-zinc-100 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs">
          <GitBranch className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span>GitHub</span>
        </div>

        {/* Animated Beam 1 */}
        <div className="relative h-[2px] min-w-[14px] flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_8px_rgba(56,189,248,0.9)]"
          />
        </div>

        {/* Node 2: Next.js */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-lg sm:flex-row sm:gap-1.5 border border-indigo-400/25 bg-zinc-900/90 px-1.5 py-1.5 text-[10px] leading-none font-mono text-zinc-100 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs">
          <Cpu className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
          <span>Next.js</span>
        </div>

        {/* Animated Beam 2 */}
        <div className="relative h-[2px] min-w-[14px] flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{
              duration: 1.8,
              delay: 0.7,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_rgba(52,211,153,0.9)]"
          />
        </div>

        {/* Node 3: AI + DB */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-lg sm:flex-row sm:gap-1.5 border border-emerald-400/25 bg-zinc-900/90 px-1.5 py-1.5 text-[10px] leading-none font-mono text-zinc-100 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-xs">
          <Database className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span>AI + DB</span>
        </div>
      </div>
    </div>
  );
}

export default LiveArchFlow;