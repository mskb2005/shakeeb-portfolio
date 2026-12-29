"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 22, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 22, mass: 0.35 });

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(52, 211, 153, 0.14), rgba(139, 92, 246, 0.08) 42%, transparent 72%)`;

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
      {/* Visible 60fps cursor spotlight floating over dark surfaces */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden sm:block"
        style={{ background: spotlightBg }}
      />

      {/* Crisp route-change shimmer sweep at the top */}
      <motion.div
        key={`sweep-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500 shadow-[0_0_16px_rgba(52,211,153,0.9)]"
      />

      {/* Smooth zoom + blur-fade page transition */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 24, scale: 0.985, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}