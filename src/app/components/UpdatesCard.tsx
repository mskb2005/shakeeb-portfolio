"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  Award,
  BadgeCheck,
  ExternalLink,
  Sparkles,
  Trophy,
} from "lucide-react";

interface PortfolioUpdate {
  type: string;
  title: string;
  organization: string;
  date: string;
  status: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  credentialId: string;
}

const FILTERS = ["All", "Internship", "Certificate", "Credential"];

function getTypeIcon(type: string) {
  const lower = type.toLowerCase();
  if (lower.includes("intern")) return <Briefcase className="h-4 w-4 text-indigo-400" />;
  if (lower.includes("cert")) return <Award className="h-4 w-4 text-emerald-400" />;
  if (lower.includes("achieve")) return <Trophy className="h-4 w-4 text-amber-400" />;
  return <BadgeCheck className="h-4 w-4 text-sky-400" />;
}

export function UpdatesCard() {
  const [updates, setUpdates] = useState<PortfolioUpdate[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUpdates() {
      try {
        const res = await fetch("/api/updates");
        const data = await res.json();
        if (Array.isArray(data.updates)) {
          setUpdates(data.updates);
        }
      } catch {
        // Keep empty state gracefully
      } finally {
        setLoading(false);
      }
    }

    loadUpdates();
  }, []);

  const filtered =
    activeFilter === "All"
      ? updates
      : updates.filter(
          (item) => item.type.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <div className="w-full rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-6 backdrop-blur-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-zinc-100">
            Internships, Certificates & Credentials
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live Sheet Sync
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                activeFilter === filter
                  ? "bg-indigo-600 text-white"
                  : "border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl border border-zinc-800/60 bg-zinc-950/40"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500">
          No entries found for this filter yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/70 bg-zinc-950/50 transition hover:border-indigo-500/40 hover:bg-zinc-900/70"
            >
              {item.imageUrl && (
                <div className="h-36 w-full overflow-hidden border-b border-zinc-800/70 bg-zinc-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(item.type)}
                      <span className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                        {item.type}
                      </span>
                    </div>

                    {item.status && (
                      <span className="rounded-full bg-zinc-800/80 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-indigo-300">
                    {item.organization}
                    {item.date ? ` | ${item.date}` : ""}
                  </p>

                  {item.description && (
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  )}
                </div>

                {(item.credentialId || item.linkUrl) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/60 pt-3 text-[11px]">
                    <span className="truncate font-mono text-zinc-500">
                      {item.credentialId ? `ID: ${item.credentialId}` : ""}
                    </span>
                    {item.linkUrl && (
                      <a
                        href={
                          item.linkUrl.startsWith("http")
                            ? item.linkUrl
                            : `https://${item.linkUrl}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-indigo-400 transition hover:text-indigo-300"
                      >
                        View <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UpdatesCard;