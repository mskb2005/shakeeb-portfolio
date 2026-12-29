"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export function SriLankaGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerDown = useRef<number | null>(null);
  const pointerDelta = useRef<number>(0);
  const rotationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = Math.round(canvas.offsetWidth || 260);
    let phi = 3.2;
    let rafId = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: size,
      height: size,
      phi,
      theta: 0.18,
      dark: 1,
      diffuse: 1.35,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.16, 0.19, 0.3],
      markerColor: [0.38, 0.65, 1],
      glowColor: [0.22, 0.28, 0.62],
      markers: [{ location: [7.8731, 80.7718], size: 0.09 }],
    });

    canvas.style.opacity = "1";

    function animate() {
      if (pointerDown.current === null) {
        phi += 0.004;
      }
      globe.update({ phi: phi + rotationRef.current });
      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      globe.destroy();
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[260px] select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-indigo-500/20 blur-2xl"
      />
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerDown.current = e.clientX - pointerDelta.current;
          if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }}
        onPointerUp={() => {
          pointerDown.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerOut={() => {
          pointerDown.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onMouseMove={(e) => {
          if (pointerDown.current !== null) {
            const delta = e.clientX - pointerDown.current;
            pointerDelta.current = delta;
            rotationRef.current = delta / 140;
          }
        }}
        onTouchMove={(e) => {
          if (pointerDown.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerDown.current;
            pointerDelta.current = delta;
            rotationRef.current = delta / 110;
          }
        }}
        className="h-full w-full cursor-grab opacity-0 transition-opacity duration-700"
      />
      <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-zinc-950/80 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 backdrop-blur">
        Sri Lanka · 7.87° N, 80.77° E · Drag to spin
      </div>
    </div>
  );
}

export default SriLankaGlobe;