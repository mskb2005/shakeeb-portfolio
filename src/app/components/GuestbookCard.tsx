"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, MessageSquarePlus, Send } from "lucide-react";

interface Entry {
  id: string;
  name: string;
  role: string | null;
  message: string;
  created_at: string;
}

export function GuestbookCard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => r.json())
      .then((d: { entries?: Entry[] }) => setEntries(d.entries ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    setStatus("");

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, message }),
      });
      const data = (await res.json()) as { entry?: Entry; error?: string };
      if (!res.ok || !data.entry) {
        setStatus(data.error || "Could not post your note.");
      } else {
        setEntries((prev) => [data.entry!, ...prev]);
        setName("");
        setRole("");
        setMessage("");
        setStatus("Note added to the guestbook.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="guestbook"
      className="scroll-mt-24 space-y-6 rounded-3xl border border-white/10 bg-zinc-950/70 p-6 sm:p-8"
    >
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-indigo-300">
          <MessageSquarePlus className="h-3.5 w-3.5" />
          <span>LIVE POSTGRESQL GUESTBOOK</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Leave a quick note
        </h2>
        <p className="max-w-xl text-sm text-zinc-400">
          Visited the site, reviewed a project, or worked together? Drop a short message stored live in Supabase PostgreSQL.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="text"
          required
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-400/60"
        />
        <input
          type="text"
          maxLength={60}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role or company (optional)"
          className="rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-400/60"
        />
        <textarea
          required
          rows={2}
          maxLength={280}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a short note..."
          className="rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-indigo-400/60 sm:col-span-2"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
          <span className="text-xs text-zinc-400">{status}</span>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            Sign Guestbook
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
        {loading ? (
          <p className="text-xs text-zinc-500">Loading guestbook notes...</p>
        ) : entries.length === 0 ? (
          <p className="text-xs text-zinc-500">No notes yet. Be the first to sign.</p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4"
            >
              <p className="text-sm leading-relaxed text-zinc-200">
                “{entry.message}”
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs text-zinc-500">
                <span className="truncate font-medium text-zinc-300">
                  {entry.name}
                  {entry.role ? ` · ${entry.role}` : ""}
                </span>
                <span className="shrink-0">
                  {new Date(entry.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default GuestbookCard;