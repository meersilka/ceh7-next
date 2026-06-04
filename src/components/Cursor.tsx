"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const ringX = useSpring(mx, { stiffness: 220, damping: 22, mass: 0.4 });
  const ringY = useSpring(my, { stiffness: 220, damping: 22, mass: 0.4 });

  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const isCoarse = useRef(false);

  useEffect(() => {
    isCoarse.current = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse.current) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest("a, button, [role='button'], input, textarea, [data-cursor='hover']");
      setHover(!!interactive);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);

    document.documentElement.classList.add("has-custom-cursor");

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [mx, my, visible]);

  if (isCoarse.current) return null;

  return (
    <>
      {/* точка-таргет — точная позиция курсора */}
      <motion.div
        aria-hidden
        style={{
          x: mx,
          y: my,
          opacity: visible ? 1 : 0,
        }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#f0ede2",
            transition: "transform 0.15s ease",
            transform: hover ? "scale(0)" : "scale(1)",
          }}
        />
      </motion.div>

      {/* кольцо с задержкой через spring */}
      <motion.div
        aria-hidden
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        className="fixed top-0 left-0 z-[9998] pointer-events-none mix-blend-difference"
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color] duration-200 ease-out"
          style={{
            width: hover ? 56 : 32,
            height: hover ? 56 : 32,
            border: "1.5px solid #f0ede2",
            background: hover ? "rgba(255,91,31,0.18)" : "transparent",
          }}
        />
      </motion.div>
    </>
  );
}
