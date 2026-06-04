"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const contacts = [
  { label: "адрес", value: "Москва, 2-й Грайвороновский пр-д, 32с4", href: null },
  { label: "телефон", value: "+7 495 333-44-55", href: "tel:+74953334455" },
  { label: "почта", value: "zayavka@ceh7.ru", href: "mailto:zayavka@ceh7.ru" },
  { label: "режим", value: "Пн—Вс · 09:00 — 23:00", href: null },
];

function maskPhone(input: string) {
  let v = input.replace(/\D/g, "").slice(0, 11);
  if (v.startsWith("8")) v = "7" + v.slice(1);
  if (!v.startsWith("7") && v.length) v = "7" + v;
  const p = v.slice(1);
  let out = p.length ? "+7" : "";
  if (p.length > 0) out += " " + p.slice(0, 3);
  if (p.length >= 3) out += " " + p.slice(3, 6);
  if (p.length >= 6) out += "-" + p.slice(6, 8);
  if (p.length >= 8) out += "-" + p.slice(8, 10);
  return out;
}

export default function Contact() {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setPhone("");
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="bg-bg-2 py-[120px]">
      <div className="mx-auto max-w-[1280px] px-8 grid lg:grid-cols-2 gap-20 items-start">
        <Reveal>
          <span className="font-mono text-[13px] text-accent tracking-[0.08em] uppercase block mb-6">
            // 05 — КОНТАКТЫ
          </span>
          <h2 className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[clamp(40px,5vw,64px)] mb-6">
            Запишитесь —<br />дальше всё прозрачно
          </h2>
          <p className="text-lg text-ink-2 mb-12 max-w-[480px] leading-[1.55]">
            Оставьте номер. Мастер-консультант перезвонит в течение часа, согласует время и предварительный объём работ.
          </p>
          <div className="grid gap-6">
            {contacts.map((c, i) => (
              <div
                key={c.label}
                className={`grid grid-cols-[100px_1fr] gap-4 py-4 ${
                  i === 0 ? "border-t" : ""
                } border-b border-line`}
              >
                <span className="font-mono text-[12px] text-accent uppercase tracking-[0.08em] pt-0.5">
                  [ {c.label} ]
                </span>
                {c.href ? (
                  <a className="text-[15px] text-ink hover:text-accent transition-colors leading-snug" href={c.href}>
                    {c.value}
                  </a>
                ) : (
                  <span className="text-[15px] text-ink leading-snug">{c.value}</span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={onSubmit}
            className="bg-bg-3 border border-line p-10 grid gap-6"
          >
            <div className="grid gap-2.5">
              <label className="font-mono text-[12px] text-muted uppercase tracking-[0.08em]">
                Имя
              </label>
              <input
                required
                name="name"
                type="text"
                placeholder="Как к вам обращаться"
                className="bg-bg border border-line text-ink px-4 py-3.5 outline-none focus:border-accent transition-colors placeholder:text-muted"
              />
            </div>
            <div className="grid gap-2.5">
              <label className="font-mono text-[12px] text-muted uppercase tracking-[0.08em]">
                Телефон
              </label>
              <input
                required
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
                placeholder="+7 ___ ___-__-__"
                className="bg-bg border border-line text-ink px-4 py-3.5 outline-none focus:border-accent transition-colors placeholder:text-muted"
              />
            </div>
            <div className="grid gap-2.5">
              <label className="font-mono text-[12px] text-muted uppercase tracking-[0.08em]">
                Машина и проблема
              </label>
              <textarea
                rows={4}
                name="task"
                placeholder="Например: VW Tiguan 2018, стуки в передней подвеске на кочках"
                className="bg-bg border border-line text-ink px-4 py-3.5 outline-none focus:border-accent transition-colors placeholder:text-muted resize-y"
              />
            </div>
            <button
              type="submit"
              className={`font-mono text-[14px] font-bold tracking-[0.06em] uppercase py-4 border transition-all ${
                sent
                  ? "bg-[#1a8044] border-[#1a8044] text-white"
                  : "bg-accent border-accent text-bg hover:bg-accent-2 hover:border-accent-2"
              }`}
            >
              {sent ? "Заявка отправлена · перезвоним в течение часа" : "Записаться на диагностику"}
            </button>
            <p className="font-mono text-[11px] text-muted leading-[1.5] text-center">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных. Без спама, только по делу.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
