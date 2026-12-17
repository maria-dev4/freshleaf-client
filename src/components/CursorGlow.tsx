"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const smoothX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.4 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hasMouse = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!hasMouse || reduceMotion) return;
    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX - 250);
      y.set(event.clientY - 250);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{
        x: smoothX,
        y: smoothY,
        background:
          "radial-gradient(circle, rgba(168,197,138,0.30) 0%, rgba(168,197,138,0) 65%)",
      }}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[500px] w-[500px] rounded-full will-change-transform"
    />
  );
}
