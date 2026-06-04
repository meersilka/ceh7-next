"use client";

import { useRef, useEffect } from "react";

type Props = {
  className?: string;
  /** диаметр пятна в px */
  size?: number;
  /** цвет пятна */
  color?: string;
};

export default function Spotlight({
  className = "",
  size = 520,
  color = "rgba(255,91,31,0.18)",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const dot = dotRef.current;
    if (!wrap || !dot) return;

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      target.current.x = e.clientX - rect.left;
      target.current.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      target.current.x = -1000;
      target.current.y = -1000;
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12;
      current.current.y += (target.current.y - current.current.y) * 0.12;
      dot.style.transform = `translate3d(${current.current.x - size / 2}px, ${
        current.current.y - size / 2
      }px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };

    wrap.addEventListener("mousemove", onMove, { passive: true });
    wrap.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, [size]);

  return (
    <div
      ref={wrapRef}
      className={`absolute inset-0 overflow-hidden pointer-events-auto ${className}`}
      aria-hidden
    >
      <div
        ref={dotRef}
        className="absolute top-0 left-0 will-change-transform"
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle, ${color}, transparent 70%)`,
          filter: "blur(10px)",
        }}
      />
    </div>
  );
}
