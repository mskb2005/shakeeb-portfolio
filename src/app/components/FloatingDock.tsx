"use client";

import type { MouseEvent } from "react";
import {
  Home,
  FolderGit2,
  Briefcase,
  Code2,
  Sparkles,
  Mail,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Experience & Credentials", href: "#updates", icon: Briefcase },
  { label: "Open Source & Stack", href: "#github", icon: Code2 },
  { label: "Ask AI Guide", href: "#ai", icon: Sparkles, isAI: true },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function FloatingDock() {
  function handleJump(
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    isAI?: boolean
  ) {
    e.preventDefault();

    if (isAI) {
      window.dispatchEvent(new CustomEvent("open-ai-guide"));
      return;
    }

    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <nav
      aria-label="Quick navigation"
      className="print:hidden fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:bottom-5"
    >
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl sm:gap-2 sm:px-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              onClick={(e) => handleJump(e, item.href, item.isAI)}
              className={
                item.isAI
                  ? "flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-white shadow-lg shadow-indigo-500/40 transition hover:scale-105 hover:bg-indigo-400 active:scale-95 sm:h-11 sm:w-11"
                  : "flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white active:scale-95 sm:h-11 sm:w-11"
              }
            >
              <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
export default FloatingDock;
