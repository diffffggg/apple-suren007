import type { ShopSettings } from "@/lib/types";

export const CATALOG_TABS = [
  "Все",
  "iPhone",
  "Samsung",
  "AirPods",
  "Чехлы",
  "Зарядные устройства",
] as const;

export const PRODUCT_CATEGORIES = [
  "iPhone",
  "Samsung",
  "AirPods",
  "Чехлы",
  "Зарядные устройства",
] as const;

export const DEFAULT_IMAGE = "/images/iphone-hero.webp";

export const DEFAULT_SETTINGS: ShopSettings = {
  id: null,
  shop_name: "Apple Suren",
  phone: "+7 (918) 034-99-59",
  telegram: "https://t.me/Suren_700",
  whatsapp: "https://wa.me/79180349959",
  instagram: "https://www.instagram.com/apple_suren_007/",
  address: "г. Сочи, ул. Навагинская, 9",
  hours: "Ежедневно 10:00–21:00",
};
