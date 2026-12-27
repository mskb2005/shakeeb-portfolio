"use client";

import { FormEvent, useState } from "react";
import {
  Bot,
  Briefcase,
  Code2,
  MessageCircle,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { BentoCard } from "./BentoCard";

interface Message {
  role: "assistant" | "user";
  text: string;
}

type ChatMode = "recruiter" | "tech" | "free";

const MODES: { id: ChatMode; label: string; icon: typeof Sparkles }[] = [
  { id: "recruiter", label: "Recruiter", icon: Briefcase },
  { id: "tech", label: "Tech Deep-Dive", icon: Code2 },
  { id: "free", label: "Free Chat", icon: MessageCircle },
];

const QUICK_PROMPTS = [
  "List all of Shakeeb's live GitHub projects",
  "Why should we hire Shakeeb as an intern?",
  "How does this portfolio's AI work?",
];

export function AiAssistantCard() {
  const [mode, setMode] = useState<ChatMode>("free");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I am Shakeeb's live Gemini AI assistant synced directly with his GitHub. Pick a mode above or ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function askQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", text: trimmed },
    ];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages, mode }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "I could not get an answer right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Network error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    askQuestion(input);
  }

  return (
    <BentoCard
      className="border-indigo-500/40 bg-gradient-to-b from-indigo-950/30 via-zinc-950/90 to-zinc-950 md:col-span-12"
      delay={0.25}
    >
      <div id="ai-assistant" className="scroll-mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-300 ring-1 ring-indigo-500/40">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-white">
                  Shakeeb&apos;s Live AI Assistant
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live GitHub Sync
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Powered by Gemini API with real-time access to all public repos
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950 p-1 text-xs font-medium">
            {MODES.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                    mode === item.id
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => askQuestion(prompt)}
              disabled={loading}
              className="rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-indigo-500 hover:text-white disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="mt-4 max-h-72 space-y-3 overflow-y-auto rounded-2xl border border-zinc-800/80 bg-zinc-950/70 p-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.role === "user" ? "justify-end" : ""
              }`}
            >
              {msg.role === "assistant" && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-300">
                  <Bot className="h-4 w-4" />
                </span>
              )}
              <p
                className={`max-w-2xl whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-800 bg-zinc-900/90 text-zinc-200"
                }`}
              >
                {msg.text}
              </p>
              {msg.role === "user" && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-zinc-300">
                  <User className="h-4 w-4" />
                </span>
              )}
            </div>
          ))}
          {loading && <p className="text-xs text-indigo-300">Thinking...</p>}
        </div>

        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about any of my GitHub projects, internships, or code..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            Ask
          </button>
        </form>
      </div>
    </BentoCard>
  );
}