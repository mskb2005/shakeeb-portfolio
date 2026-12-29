"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  { id: "hero", href: "/#hero", label: "Home", icon: Home },
  { id: "projects", href: "/#projects", label: "Projects", icon: FolderGit2 },
  { id: "updates", href: "/#updates", label: "Experience", icon: Briefcase },
  { id: "github", href: "/#github", label: "Open Source", icon: Code2 },
  { id: "contact", href: "/#contact", label: "Contact", icon: Mail },
];

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => void;
};

export function FloatingDock() {
  const pathname = usePathname();
  const router = useRouter();
  const onDiary = pathname === "/guestbook";
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (window.scrollY < 100) {
        setActiveId("hero");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const navigateWithViewTransition = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    targetId?: string
  ) => {
    // Same-page section jump
    if (pathname === "/" && targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        setActiveId(targetId);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }

    // Cross-page GPU View Transition
    const doc = document as ViewTransitionDocument;
    if (typeof doc.startViewTransition === "function") {
      e.preventDefault();
      doc.startViewTransition(() => {
        router.push(href);
      });
    }
  };

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/85 px-2.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:gap-1.5 sm:px-3">
        {NAV_ITEMS.map(({ id, href, label, icon: Icon }) => {
          const isActive = pathname === "/" && activeId === id;
          return (
            <Link
              key={href}
              href={href}
              onClick={(e) => navigateWithViewTransition(e, href, id)}
              title={label}
              aria-label={label}
              className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-150 active:scale-95 sm:h-10 sm:w-10 ${
                isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full border border-white/20 bg-white/12 shadow-[0_0_16px_rgba(255,255,255,0.12)]"
                />
              )}
              <Icon className="relative z-10 h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-zinc-200 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                {label}
              </span>
            </Link>
          );
        })}

        {/* Divider */}
        <span className="mx-1 h-5 w-px bg-white/15" />

        {/* Standout Glowing Visitor Diary Button */}
        <Link
          href="/guestbook"
          onClick={(e) => navigateWithViewTransition(e, "/guestbook")}
          title="Visitor Diary"
          aria-label="Visitor Diary"
          className={`group relative inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition duration-150 active:scale-95 sm:h-10 sm:px-3.5 ${
            onDiary
              ? "border-amber-300/80 bg-gradient-to-r from-violet-600/80 via-fuchsia-600/75 to-amber-500/80 text-white shadow-[0_0_24px_rgba(245,158,11,0.45)]"
              : "border-amber-400/45 bg-gradient-to-r from-violet-500/25 via-fuchsia-500/20 to-amber-500/25 text-amber-200 shadow-[0_0_18px_rgba(217,70,239,0.28)] hover:border-amber-300/80 hover:text-white hover:shadow-[0_0_24px_rgba(245,158,11,0.45)]"
          }`}
        >
          <BookOpen className="h-4 w-4 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.95)] transition-transform duration-150 group-hover:scale-110" />
          <span className="whitespace-nowrap">Diary</span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.95)]" />
        </Link>
      </div>
    </nav>
  );
}

export default FloatingDock;