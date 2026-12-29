"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.08), rgba(99, 102, 241, 0.04) 40%, transparent 72%)`;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen">
      {/* 60fps cursor-reactive ambient glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden sm:block"
        style={{ background: spotlightBg }}
      />

      {/* Smooth page-to-page blur-fade transition */}
      <motion.div
        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}