"use client";

import { FormEvent, useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { BentoCard } from "./BentoCard";

interface Message {
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "What AI projects has Shakeeb built?",
  "Tell me about his internships",
  "What is his tech stack?",
];

export function AiAssistantCard() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! Ask me anything about Shakeeb's projects, internships, or tech stack.",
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
        body: JSON.stringify({ messages: updatedMessages }),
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
    <BentoCard className="md:col-span-12" delay={0.25}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-white">
            Ask My AI Assistant (Powered by Gemini)
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => askQuestion(prompt)}
              disabled={loading}
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-indigo-500 hover:text-white disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 max-h-64 space-y-3 overflow-y-auto rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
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
              className={`max-w-2xl rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-800 bg-zinc-950 text-zinc-200"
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
        {loading && <p className="text-xs text-zinc-400">Thinking...</p>}
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Story Magic, SWYNEX C11, internships, or skills..."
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
    </BentoCard>
  );
}