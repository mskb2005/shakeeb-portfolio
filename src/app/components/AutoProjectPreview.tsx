"use client";

import { useState } from "react";

type AutoProjectPreviewProps = {
  repoName: string;
  owner?: string;
  homepage?: string | null;
  title?: string;
};

export function AutoProjectPreview({
  repoName,
  owner = "mskb2005",
  homepage,
  title,
}: AutoProjectPreviewProps) {
  const cleanUrl = homepage?.trim()
    ? homepage.trim().startsWith("http")
      ? homepage.trim()
      : `https://${homepage.trim()}`
    : "";

  const isThisPortfolio = repoName.toLowerCase() === "shakeeb-portfolio";
  const githubCardUrl = `https://opengraph.githubassets.com/1/${owner}/${repoName}`;
  const liveShotUrl = repoName.toLowerCase().includes("easing") ? githubCardUrl : isThisPortfolio
    ? "/opengraph-image"
    : cleanUrl
      ? `https://api.microlink.io/?url=${encodeURIComponent(
          cleanUrl
        )}&screenshot=true&meta=false&embed=screenshot.url&waitUntil=networkidle2&viewport.width=1280&viewport.height=720`
      : "";

  const [imgSrc, setImgSrc] = useState(liveShotUrl || githubCardUrl);
  const [failedAll, setFailedAll] = useState(false);

  const displayHost = cleanUrl
    ? cleanUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `github.com/${owner}/${repoName}`;

  if (failedAll) {
    return null;
  }

  return (
    <div className="mb-4 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-950/90 shadow-lg shadow-black/30">
      {/* Mini browser top bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-zinc-900/90 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="ml-1 min-w-0 flex-1 truncate rounded bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
          {displayHost}
        </div>
      </div>

      {/* Auto-updating screenshot */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
        <img
          src={imgSrc}
          alt={title ? `${title} preview` : `${repoName} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          onError={() => {
            if (imgSrc !== githubCardUrl) {
              setImgSrc(githubCardUrl);
            } else {
              setFailedAll(true);
            }
          }}
        />
      </div>
    </div>
  );
}

export default AutoProjectPreview;