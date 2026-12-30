"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  Compass,
  Loader2,
  Briefcase,
  Code2,
  MessageSquare,
  FileText,
  ChevronRight,
  ChevronLeft,
  FolderGit2,
  Award,
  Mail,
  Home,
} from "lucide-react";

type Mode = "recruiter" | "tech" | "free";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type TourStop = {
  id: string;
  label: string;
  whisper: string;
  narration: string;
  suggestedPrompt: string;
  ring: string;
};

const TOUR_STOPS: TourStop[] = [
  {
    id: "hero",
    label: "Intro",
    whisper: "Hi, I am Shakeeb's AI. Want the 20s tour?",
    narration:
      "Welcome to Muhammad Shakeeb's portfolio. He is a second-year Computer Science student in Sri Lanka building Next.js AI apps and ISO C11 systems. Press Next to explore each section.",
    suggestedPrompt: "Why should a team hire Shakeeb as an intern?",
    ring: "from-indigo-500 via-sky-400 to-violet-500",
  },
  {
    id: "projects",
    label: "Projects",
    whisper: "Live starred builds from GitHub. Ask how they work.",
    narration:
      "These are Shakeeb's starred engineering projects, pulled live from GitHub with auto-updating previews. Notice one project per row so you can inspect the build and case study properly.",
    suggestedPrompt: "Walk me through Shakeeb's best projects.",
    ring: "from-sky-400 via-indigo-500 to-cyan-400",
  },
  {
    id: "updates",
    label: "Experience",
    whisper: "Internships & certs synced live from Google Sheets.",
    narration:
      "Every internship, certificate, and credential here updates automatically from Shakeeb's live Google Sheet, including his SWYNEX C11 certificate and Microsoft Learn credentials.",
    suggestedPrompt: "Summarize Shakeeb's internships and certificates.",
    ring: "from-emerald-400 via-sky-400 to-indigo-500",
  },
  {
    id: "github",
    label: "Open Source",
    whisper: "Live GitHub archive & activity graph.",
    narration:
      "Here is Shakeeb's live open-source activity across his public GitHub repositories, complete with search filtering and his contribution graph.",
    suggestedPrompt: "What languages and tools does Shakeeb use most?",
    ring: "from-violet-500 via-indigo-500 to-sky-400",
  },
  {
    id: "contact",
    label: "Contact",
    whisper: "Ready to reach out? Message him directly here.",
    narration:
      "That concludes the tour. You can send Shakeeb a direct message below, open his live auto-updating resume, or keep chatting with me anytime.",
    suggestedPrompt: "How can I contact Shakeeb for an internship?",
    ring: "from-indigo-500 via-fuchsia-500 to-sky-400",
  },
];

const MODE_CONFIG: { id: Mode; label: string; icon: typeof Briefcase }[] = [
  { id: "recruiter", label: "Recruiter", icon: Briefcase },
  { id: "tech", label: "Tech Deep-Dive", icon: Code2 },
  { id: "free", label: "Free Chat", icon: MessageSquare },
];

export function openAIGuide(detail?: {
  prompt?: string;
  tour?: boolean;
  mode?: Mode;
}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-ai-guide", { detail }));
}

export function AIGuide() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("recruiter");
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [whisperDismissed, setWhisperDismissed] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "I am Shakeeb's live AI guide, synced with his GitHub and Google Sheet. Ask anything, switch modes above, or press Start Tour to walk through the portfolio.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeStop = TOUR_STOPS[activeStopIndex] ?? TOUR_STOPS[0];

  // Track which section is currently on screen
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    TOUR_STOPS.forEach((stop, index) => {
      const el = document.getElementById(stop.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStopIndex(index);
              setWhisperDismissed(false);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  // Scroll chat to newest message
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  function scrollToSection(id: string, stopIdx?: number) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (typeof stopIdx === "number") {
      setActiveStopIndex(stopIdx);
    }
  }

  function startTour() {
    setOpen(true);
    setTourActive(true);
    scrollToSection(TOUR_STOPS[0].id, 0);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: TOUR_STOPS[0].narration },
    ]);
  }

  function stepTour(direction: 1 | -1) {
    const nextIdx = Math.max(
      0,
      Math.min(TOUR_STOPS.length - 1, activeStopIndex + direction)
    );
    const nextStop = TOUR_STOPS[nextIdx];
    scrollToSection(nextStop.id, nextIdx);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: nextStop.narration },
    ]);
  }

  async function sendMessage(text: string, modeOverride?: Mode) {
    const clean = text.trim();
    if (!clean || loading) return;

    const useMode = modeOverride ?? mode;
    const nextHistory: ChatMessage[] = [
      ...messages,
      { role: "user", content: clean },
    ];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: useMode,
          message: clean,
          messages: nextHistory,
          history: nextHistory.slice(-10),
        }),
      });

      const data = await res.json();
      const reply =
        data?.reply ??
        data?.message ??
        data?.text ??
        data?.content ??
        data?.error ??
        "I could not reach Gemini right now. Please try again in a moment.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: String(reply) },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network issue while contacting the AI guide. Please retry.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Listen for Hero AI bar or Tour button triggers
  useEffect(() => {
    function handleOpen(e: Event) {
      const custom = e as CustomEvent<{
        prompt?: string;
        tour?: boolean;
        mode?: Mode;
      }>;
      const detail = custom.detail ?? {};
      setOpen(true);
      if (detail.mode) {
        setMode(detail.mode);
      }
      if (detail.tour) {
        setTourActive(true);
        scrollToSection(TOUR_STOPS[0].id, 0);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: TOUR_STOPS[0].narration },
        ]);
      } else if (detail.prompt) {
        void sendMessage(detail.prompt, detail.mode);
      }
    }

    window.addEventListener("open-ai-guide", handleOpen);
    return () => window.removeEventListener("open-ai-guide", handleOpen);
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <>
      {/* Floating AI Orb + live scroll-aware whisper (bottom right) */}
      <div className="print:hidden fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        <AnimatePresence mode="wait">
          {!open && !whisperDismissed && (
            <motion.div
              key={activeStop.id}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group relative hidden sm:flex max-w-[240px] items-start gap-2 rounded-2xl border border-white/15 bg-zinc-900/90 px-3.5 py-2.5 text-left shadow-xl shadow-black/40 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-xs leading-snug text-zinc-200 transition hover:text-white"
              >
                <span className="mr-1.5 font-semibold text-indigo-400">
                  {activeStop.label}:
                </span>
                {activeStop.whisper}
              </button>
              <button
                type="button"
                onClick={() => setWhisperDismissed(true)}
                aria-label="Dismiss tip"
                className="mt-0.5 shrink-0 text-zinc-500 transition hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open AI Portfolio Guide"
          className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl shadow-indigo-950/60 transition hover:scale-105 active:scale-95"
        >
          <span
            className={`absolute inset-0 animate-pulse rounded-full bg-gradient-to-tr ${activeStop.ring} opacity-80 blur-[2px]`}
          />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-zinc-950 text-indigo-300">
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Sparkles className="h-5 w-5" />
            )}
          </span>
        </button>
      </div>

      {/* Slide-Over AI Companion Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="print:hidden fixed inset-0 z-[90] bg-black/50 bg-black/40 sm:bg-transparent sm:backdrop-blur-none sm:pointer-events-none"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              data-ai-drawer="open" data-tour={tourActive ? "on" : "off"} className="print:hidden fixed bottom-0 right-0 top-0 z-[100] flex w-full max-w-[420px] flex-col border-l border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/70 backdrop-blur-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr ${activeStop.ring} p-[1.5px]`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-zinc-950">
                      <Sparkles className="h-4 w-4 text-indigo-300" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-white">
                        Shakeeb's AI Guide
                      </h2>
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      Viewing: {activeStop.label} · Live GitHub & Sheet Sync
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI Guide"
                  className="rounded-lg border border-white/10 p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Guided Tour Controls */}
              <div className="border-b border-white/10 bg-zinc-900/50 px-5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={startTour}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600/20 px-2.5 py-1.5 text-xs font-medium text-indigo-300 ring-1 ring-indigo-500/30 transition hover:bg-indigo-600/30"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>{tourActive ? "Restart Tour" : "Start 20s Tour"}</span>
                  </button>

                  {tourActive && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => stepTour(-1)}
                        disabled={activeStopIndex === 0}
                        className="rounded-lg border border-white/10 p-1 text-zinc-300 transition hover:bg-zinc-800 disabled:opacity-40"
                        aria-label="Previous stop"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[42px] text-center text-[11px] font-medium text-zinc-400">
                        {activeStopIndex + 1} / {TOUR_STOPS.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepTour(1)}
                        disabled={activeStopIndex === TOUR_STOPS.length - 1}
                        className="rounded-lg border border-white/10 p-1 text-zinc-300 transition hover:bg-zinc-800 disabled:opacity-40"
                        aria-label="Next stop"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Quick Jump Navigation */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection("hero", 0)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-[10.5px] text-zinc-300 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <Home className="h-3 w-3" /> Top
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects", 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-[10.5px] text-zinc-300 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <FolderGit2 className="h-3 w-3" /> Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("updates", 2)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-[10.5px] text-zinc-300 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <Award className="h-3 w-3" /> Credentials
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact", 4)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/70 px-2.5 py-1 text-[10.5px] text-zinc-300 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <Mail className="h-3 w-3" /> Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/resume")}
                    className="inline-flex items-center gap-1 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1 text-[10.5px] text-indigo-300 transition hover:bg-indigo-500/20"
                  >
                    <FileText className="h-3 w-3" /> Resume
                  </button>
                </div>
              </div>

              {/* Mode Switcher */}
              <div className="flex gap-1.5 px-5 pt-3">
                {MODE_CONFIG.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium transition ${
                      mode === id
                        ? "bg-indigo-600 text-white"
                        : "border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Messages */}
              <div className="flex-1 min-h-0 space-y-3 overflow-y-auto overscroll-contain touch-pan-y px-5 py-4">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white"
                          : "border border-white/10 bg-zinc-900/80 text-zinc-200"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/80 px-3.5 py-2.5 text-xs text-zinc-400">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Contextual prompt suggestion */}
              <div className="border-t border-white/10 bg-zinc-950/90 px-5 py-3">
                <button
                  type="button"
                  onClick={() => void sendMessage(activeStop.suggestedPrompt)}
                  className="mb-2.5 w-full truncate rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-1.5 text-left text-[11px] text-zinc-300 transition hover:border-indigo-500/40 hover:text-white"
                >
                  Ask: “{activeStop.suggestedPrompt}”
                </button>

                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything about Shakeeb..."
                    className="flex-1 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 outline-none transition focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-500 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default AIGuide;