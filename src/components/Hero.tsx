"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Counter from "./Counter";
import Spotlight from "./Spotlight";

const Gear3D = dynamic(() => import("./Gear3D"), { ssr: false });

type Stat = {
  to: number;
  suffix?: string;
  separator?: string;
  label: string;
};

const stats: Stat[] = [
  { to: 12, label: "лет работы" },
  { to: 8400, separator: " ", label: "машин в год" },
  { to: 25, label: "мастеров в смене" },
  { to: 2, suffix: "/24", label: "года гарантии · 24 ч заявки" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[140px] pb-[80px] px-8">
      <div
        className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-[30%] -left-[10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,91,31,0.18), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <Spotlight size={560} color="rgba(255,91,31,0.22)" />

      <div className="absolute right-0 top-0 w-full lg:w-[60%] h-full pointer-events-none">
        <Gear3D />
      </div>
      <div className="absolute inset-y-0 left-0 w-full lg:w-[60%] pointer-events-none bg-gradient-to-r from-bg via-bg/85 to-bg/10" />

      <div className="relative w-full max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-between font-mono text-[13px] text-muted uppercase tracking-[0.06em] mb-16 pb-5 border-b border-line"
        >
          <span>[ TECH-CENTER / EST. 2009 ]</span>
          <span className="hidden sm:inline">МСК · ОТКРЫТО 09:00 — 23:00</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display font-bold leading-[0.88] tracking-[-0.04em] mb-12 text-[clamp(96px,22vw,280px)] flex items-baseline gap-10"
        >
          <span className="inline-block">ЦЕХ</span>
          <span
            className="inline-block italic"
            style={{
              WebkitTextStroke: "2px var(--color-accent)",
              color: "transparent",
            }}
          >
            07
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[clamp(18px,2vw,24px)] max-w-[640px] text-ink-2 mb-14 leading-[1.5]"
        >
          Техцентр полного цикла. От плановой замены масла до восстановления геометрии кузова — на оригинальном оборудовании и софте дилерских центров.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex gap-4 mb-24 flex-wrap"
        >
          <a
            href="#contact"
            className="font-mono text-[14px] font-bold tracking-[0.06em] uppercase px-8 py-[18px] bg-accent text-bg border border-accent hover:bg-accent-2 hover:border-accent-2 hover:-translate-y-0.5 transition-all"
          >
            Записаться на сервис
          </a>
          <a
            href="#services"
            className="font-mono text-[14px] font-bold tracking-[0.06em] uppercase px-8 py-[18px] bg-transparent text-ink border border-line hover:border-accent hover:text-accent transition-colors"
          >
            Что мы делаем →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-line pt-8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 + i * 0.1 }}
              className="flex flex-col gap-2"
            >
              <Counter
                to={s.to}
                suffix={s.suffix}
                separator={s.separator}
                duration={1.8}
                className="font-display font-bold leading-none text-accent text-[clamp(36px,4vw,56px)] tabular-nums"
              />
              <span className="font-mono text-[12px] text-muted uppercase tracking-[0.05em] leading-snug">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
