"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Процесс" },
  { href: "#guarantee", label: "Гарантии" },
  { href: "#contact", label: "Контакты" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b border-line transition-colors ${
        scrolled ? "bg-bg/85 backdrop-blur-md" : "bg-bg/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-[1280px] flex items-center justify-between gap-8 px-8 py-[18px]">
        <a href="#top" className="font-mono font-bold text-[18px] tracking-[0.05em] inline-flex items-center gap-[10px]">
          <span className="text-accent">▣</span> ЦЕХ 7
        </a>
        <nav className="hidden md:flex gap-8 font-mono text-[13px] tracking-[0.04em] uppercase">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink-2 hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="tel:+74953334455"
          className="font-mono text-[14px] font-bold px-[18px] py-[10px] border border-line hover:border-accent hover:text-accent transition-colors"
        >
          +7 495 333-44-55
        </a>
      </div>
    </header>
  );
}
