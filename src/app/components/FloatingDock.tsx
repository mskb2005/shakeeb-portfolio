"use client";

import { motion } from "framer-motion";
import {
  Home,
  FolderGit2,
  Briefcase,
  Code2,
  Sparkles,
  Mail,
} from "lucide-react";

const DOCK_ITEMS = [
  { label: "Home", href: "#top", icon: Home },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Stack", href: "#stack", icon: Code2 },
  { label: "Ask AI", href: "#ai-assistant", icon: Sparkles, accent: true },
  { label: "Email", href: "mailto:mgmshakeeb2005@gmail.com", icon: Mail },
];

export function FloatingDock() {
  const handleJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "#top") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Quick navigation dock"
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-zinc-700/70 bg-zinc-950/75 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:gap-1.5 sm:p-2">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={(e) => handleJump(e, item.href)}
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              aria-label={item.label}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors sm:h-11 sm:w-11 ${
                item.accent
                  ? "bg-indigo-600/90 text-white shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:bg-indigo-500"
                  : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100"
              }`}
            >
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-100 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                {item.label}
              </span>
            </motion.a>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default FloatingDock;