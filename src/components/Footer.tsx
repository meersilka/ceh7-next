export default function Footer() {
  return (
    <footer className="bg-bg border-t border-line py-[80px_0_32px]">
      <div className="mx-auto max-w-[1280px] px-8 grid md:grid-cols-[2fr_1fr_1fr] gap-16 mb-16">
        <div className="flex flex-col gap-3.5">
          <span className="font-mono font-bold text-[18px] tracking-[0.05em] inline-flex items-center gap-[10px]">
            <span className="text-accent">▣</span> ЦЕХ 7
          </span>
          <p className="text-sm text-muted max-w-[380px] leading-[1.55]">
            Техцентр полного цикла на 14 постов. Москва, Грайвороновский, с 2009.
          </p>
        </div>
        <div className="flex flex-col gap-3.5">
          <span className="font-mono text-[12px] text-accent uppercase tracking-[0.08em] mb-2">
            // Навигация
          </span>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="#services">Услуги</a>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="#process">Процесс</a>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="#guarantee">Гарантии</a>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="#contact">Контакты</a>
        </div>
        <div className="flex flex-col gap-3.5">
          <span className="font-mono text-[12px] text-accent uppercase tracking-[0.08em] mb-2">
            // Контакты
          </span>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="tel:+74953334455">+7 495 333-44-55</a>
          <a className="text-sm text-ink-2 hover:text-accent transition-colors" href="mailto:zayavka@ceh7.ru">zayavka@ceh7.ru</a>
          <span className="text-sm text-muted">Пн—Вс · 09:00 — 23:00</span>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-8 pt-8 border-t border-line font-mono text-[12px] text-muted text-center tracking-[0.04em]">
        © ЦЕХ 7, 2009 — 2026 · ОГРН 1187746000000
      </div>
    </footer>
  );
}
