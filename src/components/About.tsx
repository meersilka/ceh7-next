"use client";

import Reveal from "./Reveal";

const standards = [
  "Фотоотчёт на каждом этапе",
  "Оригинальные запчасти или согласованные аналоги",
  "Чек-лист приёмки в 38 пунктов",
  "Гарантия 2 года на работы",
  "Хранение старых деталей до выдачи",
];

export default function About() {
  return (
    <section id="about" className="bg-bg-2 py-[120px]">
      <div className="mx-auto max-w-[1280px] px-8">
        <Reveal className="mb-20 max-w-[720px]">
          <span className="font-mono text-[13px] text-accent tracking-[0.08em] uppercase block mb-6">
            // 01 — О ЦЕНТРЕ
          </span>
          <h2 className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[clamp(40px,5vw,64px)]">
            Цех, который не делает вид
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-[1.4fr_1fr] gap-16 items-start">
          <Reveal className="space-y-5">
            <p className="text-lg text-ink-2 leading-[1.65] max-w-[540px]">
              Мы не «универсальный сервис у дороги». Мы — стационарный техцентр на 14 постов, заточенный под три задачи: точная диагностика, прозрачный ремонт, понятный отчёт.
            </p>
            <p className="text-lg text-ink-2 leading-[1.65] max-w-[540px]">
              Каждая машина при приёмке проходит обязательный осмотр на подъёмнике с фотофиксацией. После — расчёт работ. До согласования с вами никто ничего не разбирает.
            </p>
            <p className="text-lg text-ink-2 leading-[1.65] max-w-[540px]">
              Без «доезжайте — посмотрим». Без «оно у вас и так бы сломалось». Цена и срок — до старта работ.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="bg-bg-3 border border-line p-10">
            <span className="font-mono text-[12px] text-accent tracking-[0.1em] mb-6 block">
              [ STANDARD ]
            </span>
            <ul className="space-y-0">
              {standards.map((s, i) => (
                <li
                  key={s}
                  className={`flex gap-3 py-3.5 text-[15px] text-ink-2 ${
                    i === 0 ? "" : "border-t border-line"
                  }`}
                >
                  <span className="text-accent font-mono">→</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
