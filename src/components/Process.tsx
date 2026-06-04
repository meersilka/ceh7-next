"use client";

import Reveal from "./Reveal";

const steps = [
  { num: "01", title: "Заявка", desc: "Звонок или форма. Согласуем время, подъезжаете без очереди в назначенный слот." },
  { num: "02", title: "Приёмка", desc: "Осмотр на подъёмнике с фотофиксацией. Дефектовка в присутствии клиента." },
  { num: "03", title: "Согласование", desc: "Расчёт работ и запчастей. Запускаем только после вашего одобрения сметы." },
  { num: "04", title: "Выдача", desc: "Контрольный тест-драйв, фотоотчёт, гарантийные документы. Машина — на ходу." },
];

export default function Process() {
  return (
    <section id="process" className="bg-bg-2 py-[120px]">
      <div className="mx-auto max-w-[1280px] px-8">
        <Reveal className="mb-20 max-w-[720px]">
          <span className="font-mono text-[13px] text-accent tracking-[0.08em] uppercase block mb-6">
            // 03 — КАК ЭТО РАБОТАЕТ
          </span>
          <h2 className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[clamp(40px,5vw,64px)]">
            Четыре шага<br />без сюрпризов в счёте
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.08} className="pt-8 border-t-2 border-accent">
              <span className="font-display font-bold text-[64px] text-accent block leading-none mb-4 tracking-[-0.02em]">
                {step.num}
              </span>
              <h3 className="font-display font-bold text-2xl mb-3">{step.title}</h3>
              <p className="text-[15px] text-ink-2 leading-[1.55]">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
