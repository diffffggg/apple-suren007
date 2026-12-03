import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/contexts/StoreContext";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "#catalog", label: "Каталог", id: "catalog" },
  { href: "#advantages", label: "Преимущества", id: "advantages" },
  { href: "#reviews", label: "Отзывы", id: "reviews" },
  { href: "#contacts", label: "Контакты", id: "contacts" },
];

export function SiteHeader({ onContact }: { onContact: () => void }) {
  const { settings } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((section): section is HTMLElement => Boolean(section));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/85 shadow-[0_18px_50px_-42px_rgba(29,29,31,0.6)]"
          : "bg-ivory/55",
      )}
    >
      <div className="relative z-50 border-b border-white/60 backdrop-blur-2xl backdrop-saturate-150">
        <div className="container-lux flex h-[66px] items-center justify-between gap-4 lg:h-[80px]">
          <a
            href="#top"
            aria-label="Apple Suren — на главную"
            className="flex min-h-11 shrink-0 items-center"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </a>

          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors",
                  active === link.id
                    ? "text-graphite"
                    : "text-graphite/60 hover:text-graphite",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-300",
                    active === link.id
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button
              type="button"
              onClick={onContact}
              className="btn-graphite inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13px] font-semibold tracking-[0.01em]"
            >
              Написать нам
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onContact}
              aria-label="Написать нам"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 bg-white/60 text-graphite/75 backdrop-blur transition hover:border-gold/40 hover:text-graphite"
            >
              <MessageCircle size={17} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/60 text-graphite backdrop-blur transition hover:border-gold/30"
            >
              {menuOpen ? (
                <X size={18} strokeWidth={1.7} />
              ) : (
                <Menu size={18} strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 bg-graphite/25 backdrop-blur-sm transition-opacity duration-400",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "glass-panel absolute inset-x-3 top-[76px] overflow-hidden rounded-[30px] p-2 transition-all duration-500",
            menuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-3 opacity-0",
          )}
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between rounded-2xl px-4 py-3.5 transition hover:bg-white/50"
              >
                <span className="flex items-baseline gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-gold-deep/60">
                    0{index + 1}
                  </span>
                  <span className="text-[19px] font-medium tracking-[-0.02em] text-graphite">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-gold-deep/40 transition group-hover:text-gold-deep"
                />
              </a>
            ))}
          </nav>
          <div className="mx-3 my-2 hairline-gold" />
          <div className="flex flex-col gap-2 p-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onContact();
              }}
              className="btn-graphite flex h-12 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold"
            >
              Написать нам
              <ArrowUpRight size={15} />
            </button>
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
              className="py-2 text-center text-[12px] tracking-[0.08em] text-graphite/55"
            >
              {settings.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
