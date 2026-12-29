"use client";

import { motion } from "framer-motion";
import { Cpu, Database, GitBranch } from "lucide-react";

const NODES = [
  { label: "GitHub", icon: GitBranch, color: "text-sky-400" },
  { label: "Next.js", icon: Cpu, color: "text-indigo-400" },
  { label: "AI + DB", icon: Database, color: "text-emerald-400" },
];

export function LiveArchFlow() {
  return (
    <div className="rounded-xl border border-white/10 bg-zinc-950/70 px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        {NODES.map((node, idx) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="flex flex-1 items-center gap-2">
              <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/90 px-2.5 py-1.5">
                <Icon className={`h-3.5 w-3.5 ${node.color}`} />
                <span className="font-mono text-[11px] text-zinc-200">
                  {node.label}
                </span>
              </div>

              {idx < NODES.length - 1 && (
                <div className="relative h-px flex-1 overflow-hidden bg-white/15">
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      delay: idx * 0.6,
                      ease: "linear",
                    }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LiveArchFlow;