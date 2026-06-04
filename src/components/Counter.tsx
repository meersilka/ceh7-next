"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

type Props = {
  /** финальное число */
  to: number;
  /** длительность анимации в секундах */
  duration?: number;
  /** что показать перед числом (например "0") если to < 10 — добавит leading zero */
  pad?: number;
  /** суффикс (например "%", "/24") — выводится без анимации */
  suffix?: string;
  /** разделитель тысяч (например " " → "8 400") */
  separator?: string;
  className?: string;
};

function format(n: number, pad: number, separator: string) {
  const fixed = Math.round(n);
  const str = pad > 0 ? String(fixed).padStart(pad, "0") : String(fixed);
  if (!separator) return str;
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

export default function Counter({
  to,
  duration = 1.6,
  pad = 0,
  suffix = "",
  separator = "",
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {format(value, pad, separator)}
      {suffix}
    </span>
  );
}
