"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Mail,
  Search,
  Terminal,
  Briefcase,
  Code2,
  X,
} from "lucide-react";
import { profile, projects } from "../data/portfolio";

interface CommandMenuProps {
  open: boolean;
  setOpen: (val: boolean) => void;
  onCopyEmail: () => void;
}

export function CommandMenu({ open, setOpen, onCopyEmail }: CommandMenuProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, setOpen]);

  const actions = [
    {
      label: "Jump to Featured Projects",
      group: "Navigation",
      icon: Terminal,
      run: () => {
        window.location.hash = "projects";
        setOpen(false);
      },
    },
    {
      label: "Jump to Internships & Experience",
      group: "Navigation",
      icon: Briefcase,
      run: () => {
        window.location.hash = "experience";
        setOpen(false);
      },
    },
    {
      label: "Jump to Tech Stack & Credentials",
      group: "Navigation",
      icon: Code2,
      run: () => {
        window.location.hash = "stack";
        setOpen(false);
      },
    },
    {
      label: "Copy Email Address",
      group: "Quick Actions",
      icon: Copy,
      run: () => {
        onCopyEmail();
        setOpen(false);
      },
    },
    {
      label: "Send Email to Shakeeb",
      group: "Quick Actions",
      icon: Mail,
      run: () => {
        window.location.href = `mailto:${profile.email}`;
        setOpen(false);
      },
    },
    {
      label: "Open GitHub Profile (mskb2005)",
      group: "Links",
      icon: ArrowUpRight,
      run: () => {
        window.open(profile.github, "_blank");
        setOpen(false);
      },
    },
    {
      label: "Open LinkedIn Profile",
      group: "Links",
      icon: ArrowUpRight,
      run: () => {
        window.open(profile.linkedin, "_blank");
        setOpen(false);
      },
    },
    ...projects.map((p) => ({
      label: `Open Project: ${p.title}`,
      group: "Projects",
      icon: ArrowUpRight,
      run: () => {
        window.open(p.liveUrl || p.githubUrl, "_blank");
        setOpen(false);
      },
    })),
  ];

  const filtered = actions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search projects..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              />
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-900 hover:text-white"
                aria-label="Close command menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-500">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 transition hover:bg-indigo-600/20 hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-indigo-400" />
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2 text-xs text-zinc-500">
              <span>Quick Navigator</span>
              <span>Press ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}