"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

const services = [
  { num: "01", title: "Диагностика", desc: "Компьютерный скан всех блоков, осциллограф, проверка по контрольным точкам.", price: "от 1 500 ₽" },
  { num: "02", title: "ТО и замены", desc: "Масло, фильтры, тормозные жидкости, антифриз. По регламенту производителя.", price: "от 2 800 ₽" },
  { num: "03", title: "Подвеска", desc: "Стойки, рычаги, сайлентблоки, ступичные. Диагностика стуков, замена в день обращения.", price: "от 3 400 ₽" },
  { num: "04", title: "Двигатель", desc: "Ремонт ГБЦ, замена цепи и ремня ГРМ, капремонт с расточкой блока.", price: "от 9 500 ₽" },
  { num: "05", title: "Трансмиссия", desc: "Адаптация АКПП, замена масла полным потоком, ремонт сцепления, DSG, вариаторы.", price: "от 4 800 ₽" },
  { num: "06", title: "Электрика", desc: "Поиск утечек, генератор, стартер, блоки управления, кодирование ключей.", price: "от 1 800 ₽" },
  { num: "07", title: "Кузов и геометрия", desc: "Стапель, рихтовка, восстановление геометрии, покраска в окрасочной камере.", price: "от 6 500 ₽" },
  { num: "08", title: "Шиномонтаж", desc: "Балансировка на станке Hunter, развал-схождение 3D, ремонт дисков, хранение.", price: "от 1 200 ₽" },
];

const RADIUS = 480;
const CARD_W = 320;
const CARD_H = 360;

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const cylinder = cylinderRef.current;
    if (!section || !cylinder) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      // полный оборот цилиндра — 360 градусов, но нужно проскроллить только до того места,
      // где последняя карточка прошла фронт. карточек 8, шаг угла 45 deg.
      // вращаем на 360 - 45 = 315 градусов, чтобы вернуться почти к началу
      const totalRotation = 360;

      const tween = gsap.fromTo(
        cylinder,
        { rotationY: 0 },
        {
          rotationY: -totalRotation,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.5}`,
            pin: true,
            scrub: 1.2,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const step = 360 / services.length;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-bg py-[120px] overflow-hidden relative"
    >
      <div className="mx-auto max-w-[1280px] px-8 mb-16">
        <Reveal className="max-w-[720px]">
          <span className="font-mono text-[13px] text-accent tracking-[0.08em] uppercase block mb-6">
            // 02 — ЧТО ДЕЛАЕМ
          </span>
          <h2 className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[clamp(40px,5vw,64px)]">
            Восемь направлений<br />в одном цехе
          </h2>
          <p className="hidden lg:block mt-6 font-mono text-[12px] text-muted uppercase tracking-[0.08em]">
            ↳ скролл вниз — карусель вращается по кругу
          </p>
        </Reveal>
      </div>

      {/* стационарная карусель: одиночный список для мобильных */}
      <div className="lg:hidden px-8 grid sm:grid-cols-2 gap-4 max-w-[1280px] mx-auto">
        {services.map((s) => (
          <ServiceCardStatic key={s.num} s={s} />
        ))}
      </div>

      {/* 3D-цилиндр для десктопа */}
      <div className="hidden lg:block">
        <div
          className="relative mx-auto"
          style={{
            width: "100%",
            height: `${CARD_H + 80}px`,
            perspective: "1400px",
          }}
        >
          <div
            ref={cylinderRef}
            className="absolute left-1/2 top-1/2"
            style={{
              width: `${CARD_W}px`,
              height: `${CARD_H}px`,
              transformStyle: "preserve-3d",
              transform: "translate(-50%, -50%)",
              willChange: "transform",
            }}
          >
            {services.map((s, i) => {
              const angle = step * i;
              return (
                <div
                  key={s.num}
                  className="absolute inset-0"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <ServiceCard3D s={s} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard3D({ s }: { s: (typeof services)[number] }) {
  return (
    <article className="w-full h-full bg-bg-2 border border-line p-8 flex flex-col gap-4 hover:bg-bg-3 hover:border-accent/40 transition-colors group">
      <span className="font-mono text-[13px] text-muted tracking-[0.06em] group-hover:text-accent transition-colors">
        {s.num}
      </span>
      <h3 className="font-display font-bold text-[26px] tracking-[-0.01em]">
        {s.title}
      </h3>
      <p className="text-[15px] text-ink-2 leading-[1.55] flex-1">
        {s.desc}
      </p>
      <span className="font-mono text-[15px] font-bold text-accent pt-4 border-t border-line mt-auto">
        {s.price}
      </span>
    </article>
  );
}

function ServiceCardStatic({ s }: { s: (typeof services)[number] }) {
  return (
    <article className="border border-line p-7 flex flex-col gap-4 hover:bg-bg-2 transition-colors group">
      <span className="font-mono text-[13px] text-muted tracking-[0.06em] group-hover:text-accent transition-colors">
        {s.num}
      </span>
      <h3 className="font-display font-bold text-[22px] tracking-[-0.01em]">
        {s.title}
      </h3>
      <p className="text-[14px] text-ink-2 leading-[1.55] flex-1">{s.desc}</p>
      <span className="font-mono text-[14px] font-bold text-accent pt-4 border-t border-line mt-auto">
        {s.price}
      </span>
    </article>
  );
}
