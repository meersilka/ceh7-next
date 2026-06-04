"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";

type Item = {
  to: number;
  pad?: number;
  unit: string;
  title: string;
  desc: string;
};

const items: Item[] = [
  { to: 2, pad: 2, unit: "года", title: "Гарантия на работы", desc: "Если в течение двух лет проблема повторится по нашей вине — устраняем бесплатно. Без споров." },
  { to: 100, unit: "%", title: "Фиксированная смета", desc: "Цена в наряд-заказе — финальная. Если в процессе выявим дополнительное — снова согласуем." },
  { to: 24, unit: "часа", title: "Ответ на заявку", desc: "Перезваниваем в течение часа в рабочее время, ночные заявки — до полудня следующего дня." },
];

export default function Guarantee() {
  return (
    <section id="guarantee" className="bg-bg py-[120px]">
      <div className="mx-auto max-w-[1280px] px-8">
        <Reveal className="mb-20 max-w-[720px]">
          <span className="font-mono text-[13px] text-accent tracking-[0.08em] uppercase block mb-6">
            // 04 — ГАРАНТИИ
          </span>
          <h2 className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[clamp(40px,5vw,64px)]">
            Три обещания,<br />под которыми подписываемся
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {items.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.1}
              className="bg-bg-2 border border-line p-12 flex flex-col"
            >
              <Counter
                to={g.to}
                pad={g.pad ?? 0}
                duration={2}
                className="font-display font-bold text-accent text-[120px] leading-none tracking-[-0.04em] inline-block tabular-nums"
              />
              <span className="font-mono text-base text-muted tracking-[0.1em] uppercase mb-8 inline-block mt-2">
                {g.unit}
              </span>
              <h3 className="font-display font-bold text-[22px] mb-3">{g.title}</h3>
              <p className="text-[15px] text-ink-2 leading-[1.55]">{g.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
