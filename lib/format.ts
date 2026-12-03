import type { Product, ShopSettings, StockStatus } from "./types";

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatPrice(value: number): string {
  const amount = Number.isFinite(value) ? Math.round(value) : 0;
  return `${priceFormatter.format(amount)}\u00A0₽`;
}

export function formatPriceInput(value: number): string {
  return String(Math.round(Number.isFinite(value) ? value : 0));
}

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return dateFormatter.format(date).replace(/\s*г\.$/, "");
}

export function initials(name: string): string {
  const clean = name.trim();
  return clean ? clean.slice(0, 1).toUpperCase() : "A";
}

export function pluralizeReviews(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "отзыв";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "отзыва";
  }
  return "отзывов";
}

export const STOCK_META: Record<
  StockStatus,
  {
    label: string;
    badge: string;
    dot: string;
    button: string;
  }
> = {
  in_stock: {
    label: "В наличии",
    badge:
      "border-[#B7D8C3] bg-[#E9F4EC] text-[#21624A]",
    dot: "bg-[#2F7D5A]",
    button: "Купить",
  },
  on_order: {
    label: "Под заказ — привезем за 1 день",
    badge:
      "border-[#EBD2A2] bg-[#FBF0D9] text-[#8A5A14]",
    dot: "bg-[#B7791F]",
    button: "Купить",
  },
  out_of_stock: {
    label: "Нет в наличии",
    badge:
      "border-[#DAD6CF] bg-[#EFEDE9] text-[#6F6A63]",
    dot: "bg-[#8C877F]",
    button: "Уточнить",
  },
};

export function normalizeStock(value: unknown): StockStatus {
  const raw = String(value ?? "")
    .trim()
    .toLowerCase();
  if (
    raw.includes("out") ||
    raw.includes("нет") ||
    raw.includes("absent") ||
    raw.includes("sold")
  ) {
    return "out_of_stock";
  }
  if (raw.includes("order") || raw.includes("заказ") || raw.includes("preorder")) {
    return "on_order";
  }
  return "in_stock";
}

export function buildOrderMessage(product: Product): string {
  return `Здравствуйте, Apple Suren! Интересует ${product.title} за ${formatPrice(
    product.base_price,
  )}`;
}

export function buildGeneralMessage(): string {
  return "Здравствуйте, Apple Suren! Хочу подобрать технику Apple. Подскажите, пожалуйста, что есть в наличии?";
}

export function telegramHandle(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(t\.me|telegram\.me)\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
}

export function telegramLink(raw: string, text?: string): string {
  const handle = telegramHandle(raw);
  const base = handle ? `https://t.me/${handle}` : "https://t.me/Suren_700";
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function whatsappDigits(raw: string): string {
  const fromUrl = raw.match(/wa\.me\/(\d+)/i)?.[1];
  if (fromUrl) return fromUrl;
  return raw.replace(/\D/g, "");
}

export function whatsappLink(raw: string, text?: string): string {
  const digits = whatsappDigits(raw);
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function instagramLink(raw: string): string {
  const value = raw.trim();
  if (/^https?:\/\//i.test(value)) return value;
  const handle = value.replace(/^@/, "");
  return `https://www.instagram.com/${handle}/`;
}

export function instagramHandle(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
}

export function phoneLink(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

export function shopContactLinks(settings: ShopSettings) {
  return {
    phone: phoneLink(settings.phone),
    telegram: telegramLink(settings.telegram),
    whatsapp: whatsappLink(settings.whatsapp),
    instagram: instagramLink(settings.instagram),
  };
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
