import { Link } from "wouter";
import { ArrowUpRight, Instagram, Lock, Send } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import { shopContactLinks, telegramHandle, whatsappLink } from "@/lib/format";
import { Logo } from "./Logo";

export function SiteFooter() {
  const { settings } = useStore();
  const links = shopContactLinks(settings);
  const year = new Date().getFullYear();

  const nav = [
    { href: "#catalog", label: "Каталог" },
    { href: "#advantages", label: "Преимущества" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#contacts", label: "Контакты" },
  ];

  return (
    <footer className="relative mt-6 border-t border-gold/15 bg-[#f7f3ec]">
      <div className="container-lux pb-8 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.8fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[320px] text-[12.5px] leading-6 text-graphite/50">
              Оригинальная техника Apple. Проверяем при вас, помогаем с
              настройкой и ждём в магазине.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={links.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram Apple Suren"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-white/50 text-graphite/60 transition hover:border-gold/40 hover:text-gold-deep"
              >
                <Send size={14} strokeWidth={1.7} />
              </a>
              <a
                href={whatsappLink(settings.whatsapp)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Apple Suren"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-white/50 text-graphite/60 transition hover:border-gold/40 hover:text-gold-deep"
              >
                <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden>
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.25-8.24 8.25Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.18-.48-.3Z" />
                </svg>
              </a>
              <a
                href={links.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Apple Suren"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-white/50 text-graphite/60 transition hover:border-gold/40 hover:text-gold-deep"
              >
                <Instagram size={14} strokeWidth={1.7} />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow">Навигация</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[12.5px] text-graphite/55 transition hover:text-gold-deep"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Контакты</p>
            <div className="mt-4 space-y-2.5 text-[12.5px] text-graphite/55">
              <a
                href={links.phone}
                className="block text-[15px] font-semibold tracking-[-0.02em] text-graphite transition hover:text-gold-deep"
              >
                {settings.phone}
              </a>
              <a
                href={links.telegram}
                target="_blank"
                rel="noreferrer"
                className="block transition hover:text-gold-deep"
              >
                Telegram · @{telegramHandle(settings.telegram)}
              </a>
              <p>{settings.address}</p>
              <p>{settings.hours}</p>
            </div>
            <a
              href={links.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[10.5px] text-graphite/40 transition hover:text-gold-deep"
            >
              Instagram
              <ArrowUpRight size={11} />
            </a>
            <p className="mt-2 max-w-[300px] text-[8.5px] leading-4 text-graphite/30">
              Instagram принадлежит Meta, признанной экстремистской организацией
              и запрещённой в РФ.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gold/15 pt-6">
          <div className="flex flex-col items-center justify-between gap-2.5 text-[10px] text-graphite/35 sm:flex-row">
            <p>© {year} Apple Suren. Все права защищены.</p>
            <p>Apple является товарным знаком Apple Inc.</p>
          </div>
          <div className="mt-4 flex justify-center">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] tracking-[0.04em] text-graphite/30 transition hover:bg-white/50 hover:text-gold-deep"
            >
              <Lock size={11} strokeWidth={1.8} />
              Панель управления
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
