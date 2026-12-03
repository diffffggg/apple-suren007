import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, MessageCircle, ScanLine, Sparkles } from "lucide-react";

function Plaque({
  icon,
  label,
  className,
  delay,
}: {
  icon: ReactNode;
  label: string;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={`glass-plaque absolute z-20 flex items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3 ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-br from-white/90 to-champagne/70 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-9 sm:w-9">
        {icon}
      </span>
      <span className="text-[10.5px] font-semibold leading-tight tracking-[-0.01em] text-graphite/80 sm:text-[12px]">
        {label}
      </span>
    </div>
  );
}

export function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-[104px] sm:pt-[118px] lg:pb-24 lg:pt-[140px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-aura right-[-10%] top-[-8%] h-[760px] w-[760px] sm:h-[980px] sm:w-[980px] lg:right-[-4%]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ivory to-transparent" />
      </div>

      <div className="container-lux relative">
        <div className="grid items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 xl:gap-10">
          <div className="relative z-10 max-w-[700px]">
            <div
              className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gradient-to-r from-white/70 via-champagne/55 to-white/40 px-3.5 py-1.5 backdrop-blur-md"
              style={{ animationDelay: "40ms" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-gold/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-gold-deep sm:text-[10px]">
                В НАЛИЧИИ
              </span>
            </div>

            <h1
              className="animate-fade-up mt-6 text-balance text-[clamp(2rem,5.35vw,4.05rem)] font-semibold leading-[1.04] tracking-[-0.048em] sm:mt-7"
              style={{ animationDelay: "120ms" }}
            >
              <span className="block text-graphite">
                Оригинальная техника
                <br className="hidden sm:block" /> Apple и Samsung.
              </span>
              <span className="metal-text animate-shimmer mt-1 block pb-1">
                Проверяем при вас.
              </span>
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-[540px] text-pretty text-[15px] leading-7 text-graphite/60 sm:mt-6 sm:text-[16.5px]"
              style={{ animationDelay: "200ms" }}
            >
              Каждое устройство сверяем по серийному номеру и IMEI до оплаты.
              Напишите нам — ответим и подберём модель.
            </p>

            <div
              className="animate-fade-up mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#catalog"
                className="btn-graphite group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[13.5px] font-semibold tracking-[0.01em]"
              >
                Смотреть каталог
                <ArrowRight
                  size={16}
                  strokeWidth={1.9}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <button
                type="button"
                onClick={onContact}
                className="btn-glass inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[13.5px] font-semibold text-graphite/80"
              >
                <MessageCircle size={16} strokeWidth={1.7} className="text-gold-deep" />
                Написать в мессенджер
              </button>
            </div>

            <div
              className="animate-fade-up mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-graphite/40 sm:mt-8 sm:text-[10px]"
              style={{ animationDelay: "360ms" }}
            >
              {["Проверка при вас", "Самовывоз", "Настройка"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-gold/70" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            className="animate-fade-up relative mx-auto w-full max-w-[460px] sm:max-w-[520px] lg:max-w-[580px]"
            style={{ animationDelay: "180ms" }}
          >
            <div className="relative aspect-[3/4] w-full">
              <div className="hero-aura absolute inset-[-12%] z-0" />

              <img
                src="/images/iphone-hero-hd-1120.webp"
                srcSet="/images/iphone-hero-hd-700.webp 700w, /images/iphone-hero-hd-1120.webp 1120w"
                sizes="(min-width: 1024px) 580px, (min-width: 640px) 520px, 92vw"
                alt="iPhone в титановом корпусе — студийное фото Apple Suren"
                width={1120}
                height={1493}
                fetchPriority="high"
                decoding="async"
                className="photo-shadow relative z-10 h-full w-full object-contain"
              />

              <div
                aria-hidden
                className="absolute left-[20%] top-[12%] z-20 h-1 w-1 rounded-full bg-gold/70 shadow-[0_0_14px_5px_rgba(229,197,149,0.55)]"
              />
              <div
                aria-hidden
                className="absolute right-[14%] top-[30%] z-20 h-0.5 w-0.5 rounded-full bg-gold/70 shadow-[0_0_10px_4px_rgba(229,197,149,0.5)]"
              />
              <div
                aria-hidden
                className="absolute bottom-[24%] right-[8%] z-20 h-1 w-1 rounded-full bg-champagne shadow-[0_0_16px_6px_rgba(245,230,204,0.8)]"
              />

              <Plaque
                icon={<BadgeCheck size={16} strokeWidth={1.7} />}
                label="100% оригинал"
                className="animate-float-slow -top-7 left-0 sm:-left-6 lg:-left-12 lg:-top-12"
                delay="0ms"
              />
              <Plaque
                icon={<ScanLine size={16} strokeWidth={1.7} />}
                label="Проверка IMEI"
                className="animate-float-slower bottom-[1%] right-0 sm:-right-5"
                delay="700ms"
              />
              <Plaque
                icon={<Sparkles size={15} strokeWidth={1.7} />}
                label="Оригинальная техника"
                className="animate-float-slowest -left-2 top-[62%] sm:-left-8"
                delay="1400ms"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
