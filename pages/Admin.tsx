import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowUpRight,
  ContactRound,
  LogOut,
  Package,
  Star,
} from "lucide-react";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { ProductsTab } from "@/components/admin/ProductsTab";
import { ReviewsTab } from "@/components/admin/ReviewsTab";
import { SettingsTab } from "@/components/admin/SettingsTab";
import { Logo } from "@/components/site/Logo";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/contexts/StoreContext";
import { cn } from "@/lib/utils";

type Tab = "products" | "reviews" | "settings";

const TABS: { id: Tab; label: string; icon: typeof Package }[] = [
  { id: "products", label: "Товары", icon: Package },
  { id: "reviews", label: "Отзывы", icon: Star },
  { id: "settings", label: "Контакты", icon: ContactRound },
];

function AdminBoot() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ivory">
      <Logo />
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-gold/25 border-t-gold" />
    </div>
  );
}

function AdminPanel() {
  const { session, signOut } = useAuth();
  const { adminProducts, adminReviews } = useStore();
  const [tab, setTab] = useState<Tab>("products");

  const counts: Record<Tab, number> = {
    products: adminProducts.length,
    reviews: adminReviews.length,
    settings: 0,
  };

  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-ivory/85 backdrop-blur-2xl backdrop-saturate-150">
        <div className="container-lux flex h-[68px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              aria-label="Apple Suren — на сайт"
              className="flex min-h-11 items-center"
            >
              <Logo compact />
            </Link>
            <span className="hidden h-5 w-px bg-gold/20 sm:block" />
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-graphite/35 sm:block">
              Панель управления
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden max-w-[190px] truncate text-[10.5px] text-graphite/35 md:block">
              {session?.user?.email}
            </span>
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/70 bg-white/50 px-3.5 text-[10.5px] font-medium text-graphite/55 backdrop-blur transition hover:border-gold/30 hover:text-graphite"
            >
              На сайт
              <ArrowUpRight size={12} />
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              aria-label="Выйти из панели управления"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/50 text-graphite/45 backdrop-blur transition hover:border-destructive/25 hover:text-destructive"
            >
              <LogOut size={14} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      <main className="container-lux py-7 sm:py-9">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Apple Suren</p>
            <h1 className="mt-2 text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-graphite">
              Панель управления
            </h1>
          </div>
          <p className="text-[10px] tracking-[0.04em] text-graphite/30">
            Данные сохраняются в Supabase
          </p>
        </div>

        <div className="sticky top-[76px] z-30 mt-5 -mx-1 px-1 py-1">
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-white/70 bg-white/55 p-1.5 shadow-[0_18px_40px_-34px_rgba(29,29,31,0.45)] backdrop-blur-xl">
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-semibold transition-all duration-300",
                    active
                      ? "bg-gradient-to-r from-[#3b3935] via-[#282725] to-[#1d1d1f] text-ivory shadow-[0_12px_26px_-16px_rgba(29,29,31,0.8)]"
                      : "text-graphite/50 hover:bg-white/60 hover:text-graphite",
                  )}
                >
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    className={active ? "text-gold" : "text-gold-deep/50"}
                  />
                  {item.label}
                  {item.id !== "settings" ? (
                    <span
                      className={cn(
                        "text-[9.5px] font-medium tabular-nums",
                        active ? "text-gold/80" : "text-graphite/30",
                      )}
                    >
                      {counts[item.id]}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          {tab === "products" ? <ProductsTab /> : null}
          {tab === "reviews" ? <ReviewsTab /> : null}
          {tab === "settings" ? <SettingsTab /> : null}
        </div>
      </main>

      <div className="container-lux pb-8 pt-4 text-center text-[9px] tracking-[0.06em] text-graphite/25">
        Apple Suren · защищённая зона владельца
      </div>
    </div>
  );
}

export default function Admin() {
  const { session, loading } = useAuth();

  useEffect(() => {
    const previous = document.title;
    document.title = "Панель управления — Apple Suren";
    return () => {
      document.title = previous;
    };
  }, []);

  if (loading) return <AdminBoot />;
  if (!session) return <AdminLogin />;
  return <AdminPanel />;
}
