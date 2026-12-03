import { useMemo, useState } from "react";
import { Search, Sparkles, X } from "lucide-react";
import { CATALOG_TABS } from "@/data/defaults";
import { useStore } from "@/contexts/StoreContext";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function ProductCatalog({
  onBuy,
}: {
  onBuy: (product: Product) => void;
}) {
  const { products } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Все");

  const normalizedQuery = query.trim().toLowerCase();

  const counts = useMemo(() => {
    return CATALOG_TABS.reduce<Record<string, number>>((acc, tab) => {
      acc[tab] =
        tab === "Все"
          ? products.length
          : products.filter((product) => product.category === tab).length;
      return acc;
    }, {});
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "Все" || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, normalizedQuery, products]);

  return (
    <section id="catalog" className="relative py-20 sm:py-24">
      <div className="container-lux">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <Reveal className="max-w-[560px]">
            <p className="eyebrow">Каталог</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.05] tracking-[-0.048em] text-graphite">
              Готовые позиции
            </h2>
            <p className="mt-3 max-w-[520px] text-[14.5px] leading-7 text-graphite/55">
              Каждая карточка — отдельное устройство. Выберите модель, а мы
              проверим её при вас.
            </p>
          </Reveal>

          <Reveal className="w-full lg:max-w-[380px]" delay={80}>
            <label className="sr-only" htmlFor="catalog-search">
              Поиск по названию модели
            </label>
            <div className="relative">
              <Search
                size={17}
                strokeWidth={1.7}
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gold-deep/55"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Найти модель — iPhone 17 Pro"
                className="h-[54px] w-full rounded-full border border-gold/20 bg-white/55 pl-12 pr-12 text-[13.5px] text-graphite shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none backdrop-blur transition placeholder:text-graphite/35 focus:border-gold/50 focus:bg-white/80 focus:shadow-[0_0_0_4px_rgba(184,146,90,0.1)] [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Очистить поиск"
                  className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-graphite/40 transition hover:bg-champagne/60 hover:text-graphite"
                >
                  <X size={15} />
                </button>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-7" delay={100}>
          <div
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
            role="tablist"
            aria-label="Категории каталога"
          >
            {CATALOG_TABS.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.01em] transition-all duration-300 sm:px-5",
                    active
                      ? "border-gold/45 bg-gradient-to-r from-[#3b3935] via-[#282725] to-[#1d1d1f] text-ivory shadow-[0_14px_30px_-18px_rgba(29,29,31,0.8),inset_0_1px_0_rgba(255,255,255,0.14)]"
                      : "border-white/70 bg-[#f1ede6]/80 text-graphite/55 backdrop-blur hover:border-gold/25 hover:bg-[#f5f2ec] hover:text-graphite/80",
                  )}
                >
                  {tab}
                  <span
                    className={cn(
                      "text-[10px] font-medium tabular-nums",
                      active ? "text-gold/85" : "text-graphite/30",
                    )}
                  >
                    {counts[tab] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filtered.length > 0 ? (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onBuy={onBuy}
              />
            ))}
          </div>
        ) : (
          <Reveal className="mt-7">
            <div className="card-titanium flex flex-col items-center justify-center rounded-[28px] px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/20 bg-champagne/40 text-gold-deep">
                <Sparkles size={22} strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em]">
                {products.length === 0
                  ? "Каталог скоро обновится"
                  : normalizedQuery
                  ? "Ничего не найдено"
                  : "Пока нет позиций в этой категории"}
              </h3>
              <p className="mt-2 max-w-[340px] text-[13px] leading-6 text-graphite/55">
                {products.length === 0
                  ? "Позиции появятся здесь, как только каталог заполнится."
                  : normalizedQuery
                  ? "Попробуйте другое название модели или посмотрите весь каталог."
                  : "Новые позиции появятся здесь, как только прибудут в магазин."}
              </p>
              {products.length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("Все");
                  }}
                  className="btn-glass mt-6 inline-flex h-11 items-center justify-center rounded-full px-6 text-[12.5px] font-semibold text-graphite/75"
                >
                  Показать все позиции
                </button>
              ) : null}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
