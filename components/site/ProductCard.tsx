import { ArrowUpRight } from "lucide-react";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice, STOCK_META } from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  index = 0,
  onBuy,
}: {
  product: Product;
  index?: number;
  onBuy: (product: Product) => void;
}) {
  const stock = STOCK_META[product.stock_status];
  const showDescription =
    product.show_description && Boolean(product.description?.trim());
  const isOutOfStock = product.stock_status === "out_of_stock";

  return (
    <article
      className="card-titanium group relative flex animate-fade-up flex-col overflow-hidden rounded-[28px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_38px_70px_-34px_rgba(184,146,90,0.55)]"
      style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.9)_0%,rgba(245,230,204,0.55)_38%,rgba(245,242,236,0)_72%)]"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
        />

        <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-2">
          <span className="shrink-0 rounded-full border border-gold/25 bg-white/55 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-gold-deep backdrop-blur">
            {product.category}
          </span>

          <span
            className={cn(
              "inline-flex min-w-0 items-center gap-1.5 rounded-full border px-2 py-1 text-[8px] font-semibold leading-[1.2] backdrop-blur",
              stock.badge,
            )}
          >
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", stock.dot)} />
            <span className="min-w-0 text-right">{stock.label}</span>
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center p-8 pb-6 sm:p-10 sm:pb-8">
          <ProductImage
            src={product.image_url}
            alt={`${product.title} — ${product.category} в Apple Suren`}
            className="photo-shadow h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-4">
        <h3 className="text-[16.5px] font-semibold leading-snug tracking-[-0.025em] text-graphite sm:text-[17px]">
          {product.title}
        </h3>

        {showDescription ? (
          <p className="mt-2 line-clamp-2 text-[12.5px] leading-6 text-graphite/55">
            {product.description}
          </p>
        ) : null}

        <div className="flex-1" />

        <div className="mt-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-graphite/35">
            Цена
          </p>
          <p className="mt-1 text-[25px] font-semibold leading-none tracking-[-0.045em] text-graphite sm:text-[27px]">
            {formatPrice(product.base_price)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onBuy(product)}
          className={cn(
            "mt-4 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-2xl text-[13px] font-semibold transition",
            isOutOfStock
              ? "btn-glass text-graphite/75"
              : "btn-graphite",
          )}
        >
          {isOutOfStock ? "Уточнить" : "Купить"}
          <ArrowUpRight size={15} strokeWidth={1.9} />
        </button>
      </div>
    </article>
  );
}
