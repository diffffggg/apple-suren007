import { ArrowUpRight, Copy, Send } from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/components/ProductImage";
import { useStore } from "@/contexts/StoreContext";
import {
  buildOrderMessage,
  copyText,
  formatPrice,
  STOCK_META,
  telegramHandle,
  telegramLink,
  whatsappLink,
} from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { BottomSheet } from "./BottomSheet";

export function OrderSheet({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { settings } = useStore();
  const message = product ? buildOrderMessage(product) : "";
  const stock = product ? STOCK_META[product.stock_status] : null;
  const isInquiry = product?.stock_status === "out_of_stock";

  const handleCopy = () => {
    if (!message) return;
    void copyText(message).then((ok) => {
      toast(ok ? "Сообщение скопировано" : "Не удалось скопировать", {
        description: ok
          ? "Вставьте текст в чат с Apple Suren."
          : "Выделите текст вручную.",
      });
    });
  };

  const handleTelegram = () => {
    if (!message) return;
    void copyText(message);
    toast("Текст скопирован", {
      description: "Вставьте его в чат Telegram — сообщение уже готово.",
    });
  };

  return (
    <BottomSheet
      open={Boolean(product)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={isInquiry ? "Уточнить наличие" : "Оформить запрос"}
      description={
        isInquiry
          ? "Напишите нам — проверим, когда модель появится, и предложим альтернативу."
          : "Выберите мессенджер — текст о модели уже готов."
      }
    >
      {product && stock ? (
        <div>
          <div className="flex items-center gap-4 rounded-2xl border border-gold/15 bg-white/50 p-3">
            <div className="h-[84px] w-[68px] shrink-0 rounded-xl bg-gradient-to-br from-white to-champagne/40 p-1.5">
              <ProductImage
                src={product.image_url}
                alt={product.title}
                className="h-full w-full"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-gold-deep/65">
                {product.category}
              </p>
              <p className="mt-1 text-[15px] font-semibold leading-snug tracking-[-0.02em]">
                {product.title}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <p className="text-[18px] font-semibold tracking-[-0.035em]">
                  {formatPrice(product.base_price)}
                </p>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[8px] font-semibold",
                    stock.badge,
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", stock.dot)} />
                  {stock.label}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-gold/15 bg-[#f7f3ec]/80 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-gold-deep/60">
                Сообщение
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-medium text-graphite/45 transition hover:bg-white/70 hover:text-graphite"
              >
                <Copy size={12} />
                Скопировать
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-6 text-graphite/75">{message}</p>
          </div>

          <div className="mt-4 grid gap-2.5">
            <a
              href={telegramLink(settings.telegram, message)}
              target="_blank"
              rel="noreferrer"
              onClick={handleTelegram}
              className="group flex h-[60px] items-center gap-3 rounded-2xl border border-gold/25 bg-gradient-to-r from-[#2a2a2c] to-[#1d1d1f] px-4 text-ivory shadow-[0_16px_34px_-22px_rgba(29,29,31,0.9)] transition hover:border-gold/50 hover:shadow-[0_20px_40px_-20px_rgba(184,146,90,0.4)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#229ED9] text-white">
                <Send size={16} strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-semibold">Telegram</span>
                <span className="block text-[10.5px] text-ivory/45">
                  @{telegramHandle(settings.telegram)}
                </span>
              </span>
              <ArrowUpRight
                size={17}
                className="text-gold/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={whatsappLink(settings.whatsapp, message)}
              target="_blank"
              rel="noreferrer"
              onClick={() => window.setTimeout(onClose, 250)}
              className="group flex h-[60px] items-center gap-3 rounded-2xl border border-gold/20 bg-white/65 px-4 text-graphite backdrop-blur transition hover:border-gold/40 hover:bg-white/85"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1E8E4E]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] fill-current"
                  aria-hidden
                >
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.25-8.24 8.25Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.18-.48-.3Z" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-semibold">WhatsApp</span>
                <span className="block text-[10.5px] text-graphite/45">
                  {settings.phone}
                </span>
              </span>
              <ArrowUpRight
                size={17}
                className="text-gold-deep/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <p className="mt-4 text-center text-[10px] leading-5 text-graphite/35">
            В Telegram текст копируется автоматически — вставьте его в чат.
          </p>
        </div>
      ) : null}
    </BottomSheet>
  );
}
