"use client";

import { useEffect, useState } from "react";

interface ProjectImageProps {
  src?: string;
  alt: string;
  tall?: boolean;
}

export function ProjectImage({ src, alt, tall = false }: ProjectImageProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!src) return;
    const img = new window.Image();
    img.onload = () => setLoaded(true);
    img.onerror = () => setLoaded(false);
    img.src = src;
  }, [src]);

  if (!src || !loaded) return null;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 ${
        tall ? "h-64 sm:h-80" : "h-44"
      }`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
    </div>
  );
}