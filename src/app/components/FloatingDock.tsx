"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Code2,
  FolderGit2,
  Home,
  Mail,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/#hero", label: "Home", icon: Home },
  { href: "/#projects", label: "Projects", icon: FolderGit2 },
  { href: "/#updates", label: "Experience", icon: Briefcase },
  { href: "/#github", label: "Open Source", icon: Code2 },
  { href: "/#contact", label: "Contact", icon: Mail },
];

export function FloatingDock() {
  const pathname = usePathname();
  const onDiary = pathname === "/guestbook";

  return (
    <motion.nav
      aria-label="Quick navigation"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:gap-1.5 sm:px-3">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            title={label}
            aria-label={label}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white sm:h-10 sm:w-10"
          >
            <Icon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-zinc-200 opacity-0 shadow-lg transition group-hover:opacity-100">
              {label}
            </span>
          </Link>
        ))}

        {/* Divider */}
        <span className="mx-1 h-5 w-px bg-white/15" />

        {/* Standout Glowing Visitor Diary Button */}
        <Link
          href="/guestbook"
          title="Visitor Diary"
          aria-label="Visitor Diary"
          className={`group relative inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition sm:h-10 sm:px-3.5 ${
            onDiary
              ? "border-amber-300/80 bg-gradient-to-r from-violet-600/80 via-fuchsia-600/75 to-amber-500/80 text-white shadow-[0_0_24px_rgba(245,158,11,0.45)]"
              : "border-amber-400/45 bg-gradient-to-r from-violet-500/25 via-fuchsia-500/20 to-amber-500/25 text-amber-200 shadow-[0_0_18px_rgba(217,70,239,0.28)] hover:border-amber-300/80 hover:text-white hover:shadow-[0_0_24px_rgba(245,158,11,0.45)]"
          }`}
        >
          <BookOpen className="h-4 w-4 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)] transition-transform duration-200 group-hover:scale-110" />
          <span className="whitespace-nowrap">Diary</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.95)]" />
        </Link>
      </div>
    </motion.nav>
  );
}

export default FloatingDock;