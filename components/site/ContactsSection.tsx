import { ArrowUpRight, Clock, Instagram, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/contexts/StoreContext";
import {
  buildGeneralMessage,
  copyText,
  instagramHandle,
  shopContactLinks,
  telegramHandle,
  telegramLink,
  whatsappLink,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-[17px] w-[17px] fill-current", className)} aria-hidden>
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.25-8.24 8.25Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.18-.48-.3Z" />
    </svg>
  );
}

export function ContactsSection({ onContact }: { onContact: () => void }) {
  const { settings } = useStore();
  const links = shopContactLinks(settings);
  const message = buildGeneralMessage();

  const handleTelegram = () => {
    void copyText(message);
    toast("Текст скопирован", {
      description: "Вставьте его в чат Telegram — мы сразу ответим.",
    });
  };

  const cards = [
    {
      href: telegramLink(settings.telegram, message),
      label: "Telegram",
      value: `@${telegramHandle(settings.telegram)}`,
      icon: <Send size={17} strokeWidth={1.8} />,
      tone: "bg-[#229ED9]/12 text-[#1B7FAE]",
      onClick: handleTelegram,
    },
    {
      href: whatsappLink(settings.whatsapp, message),
      label: "WhatsApp",
      value: settings.phone,
      icon: <WhatsAppIcon />,
      tone: "bg-[#25D366]/14 text-[#1E8E4E]",
    },
    {
      href: links.instagram,
      label: "Instagram",
      value: instagramHandle(settings.instagram),
      icon: <Instagram size={17} strokeWidth={1.8} />,
      tone: "bg-gradient-to-br from-[#F58529]/15 via-[#DD2A7B]/15 to-[#8134AF]/15 text-[#B0317E]",
    },
  ];

  return (
    <section id="contacts" className="relative py-20 sm:py-24">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow">Контакты</p>
            <h2 className="mt-4 max-w-[560px] text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.05] tracking-[-0.048em] text-graphite">
              Загляните в Apple Suren
            </h2>
            <p className="mt-3 max-w-[500px] text-[14.5px] leading-7 text-graphite/55">
              Покажем устройства, проверим при вас и поможем с настройкой.
              Напишите или позвоните — ответим и подберём модель.
            </p>

            <a
              href={links.phone}
              className="group mt-8 flex items-center justify-between gap-4 border-y border-gold/15 py-5"
            >
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-deep/65">
                  Телефон
                </p>
                <p className="mt-2 text-[clamp(1.55rem,4.2vw,2.45rem)] font-semibold tracking-[-0.045em] text-graphite transition-colors group-hover:text-gold-deep">
                  {settings.phone}
                </p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-br from-white/90 to-champagne/50 text-gold-deep transition group-hover:border-gold/40 group-hover:bg-champagne/60">
                <Phone size={19} strokeWidth={1.6} />
              </span>
            </a>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {cards.map((card) => (
                <a
                  key={card.label}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={card.onClick}
                  className="group card-titanium flex flex-col gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_18px_36px_-28px_rgba(184,146,90,0.55)]"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full",
                        card.tone,
                      )}
                    >
                      {card.icon}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-gold-deep/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                    />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-graphite">
                      {card.label}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-graphite/40">
                      {card.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <p className="mt-4 max-w-[560px] text-[9.5px] leading-4 text-graphite/35">
              Instagram принадлежит Meta Platforms Inc., деятельность которой
              признана экстремистской и запрещена на территории Российской
              Федерации.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative h-full overflow-hidden rounded-[32px] bg-graphite p-7 text-ivory shadow-[0_40px_90px_-45px_rgba(29,29,31,0.7)] sm:p-9">
              <div
                aria-hidden
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(229,197,149,0.35),transparent_70%)] blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(214,209,201,0.18),transparent_70%)] blur-2xl"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -right-2 font-serif text-[170px] italic leading-none text-ivory/[0.04]"
              >
                S
              </span>

              <div className="relative">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Магазин
                </p>
                <h3 className="mt-3 font-serif text-[32px] italic leading-none gold-text">
                  {settings.shop_name}
                </h3>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/10 bg-ivory/[0.06] text-gold">
                      <MapPin size={16} strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ivory/35">
                        Адрес
                      </p>
                      <p className="mt-1 text-[13.5px] leading-6 text-ivory/80">
                        {settings.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/10 bg-ivory/[0.06] text-gold">
                      <Clock size={16} strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-ivory/35">
                        Часы работы
                      </p>
                      <p className="mt-1 text-[13.5px] leading-6 text-ivory/80">
                        {settings.hours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-7 h-px bg-gradient-to-r from-gold/30 via-ivory/10 to-transparent" />

                <p className="text-[13px] leading-6 text-ivory/55">
                  Приходите проверить лично — покажем устройство, объясним
                  разницу моделей и поможем с переносом данных.
                </p>

                <button
                  type="button"
                  onClick={onContact}
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.07] text-[12.5px] font-semibold text-ivory backdrop-blur transition hover:border-gold/40 hover:bg-ivory/[0.12]"
                >
                  Написать нам
                  <ArrowUpRight size={15} strokeWidth={1.8} />
                </button>

                <p className="mt-4 text-center text-[9px] uppercase tracking-[0.16em] text-ivory/25">
                  Самовывоз · Проверка при вас
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
