"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function SmoothScroll() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="print:hidden pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400"
    />
  );
}

export default SmoothScroll;