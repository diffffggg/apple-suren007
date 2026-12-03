import { supabase } from "./supabase";
import { DEFAULT_SETTINGS } from "@/data/defaults";
import { describeSupabaseError } from "./errors";
import {
  instagramLink,
  normalizeStock,
  telegramLink,
  whatsappLink,
} from "./format";
import type {
  Product,
  ProductInput,
  Review,
  ReviewInput,
  SettingsInput,
  ShopSettings,
} from "./types";

type Row = Record<string, unknown>;

function asRow(value: unknown): Row {
  return value && typeof value === "object" ? (value as Row) : {};
}

function asText(value: unknown, fallback = ""): string {
  if (value === null || value === undefined) return fallback;
  return String(value).trim() || fallback;
}

function asBoolean(value: unknown): boolean {
  return value === true || value === 1 || value === "true" || value === "t";
}

function asPrice(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, value);
  const cleaned = String(value ?? "")
    .replace(/\s/g, "")
    .replace(",", ".")
    .replace(/[^\d.-]/g, "");
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

function isGenericInstagram(value: string): boolean {
  const normalized = value.trim().toLowerCase().replace(/\/+$/, "");
  return (
    !normalized ||
    normalized === "https://instagram.com" ||
    normalized === "https://www.instagram.com" ||
    normalized === "http://instagram.com" ||
    normalized === "http://www.instagram.com"
  );
}

function normalizeProduct(value: unknown): Product | null {
  const row = asRow(value);
  if (row.id === undefined || row.id === null) return null;
  const title = asText(row.title);
  if (!title) return null;

  return {
    id: row.id as string | number,
    title,
    category: asText(row.category, "iPhone"),
    base_price: asPrice(row.base_price),
    description: row.description ? asText(row.description) || null : null,
    show_description: asBoolean(row.show_description),
    stock_status: normalizeStock(row.stock_status),
    image_url: row.image_url ? asText(row.image_url) || null : null,
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

function normalizeReview(value: unknown): Review | null {
  const row = asRow(value);
  if (row.id === undefined || row.id === null) return null;
  const comment = asText(row.comment);
  const author = asText(row.author_name, "Покупатель");
  if (!comment) return null;
  const numericRating = Math.round(Number(row.rating) || 5);

  return {
    id: row.id as string | number,
    author_name: author,
    model_name: row.model_name ? asText(row.model_name) || null : null,
    rating: Math.min(5, Math.max(1, numericRating)),
    comment,
    created_at: row.created_at ? String(row.created_at) : new Date().toISOString(),
  };
}

function mergeSettings(value: unknown): ShopSettings {
  const row = asRow(value);
  const instagramRaw = asText(row.instagram, DEFAULT_SETTINGS.instagram);
  return {
    id: (row.id as string | number | undefined) ?? null,
    shop_name: asText(row.shop_name, DEFAULT_SETTINGS.shop_name),
    phone: asText(row.phone, DEFAULT_SETTINGS.phone),
    telegram: telegramLink(asText(row.telegram, DEFAULT_SETTINGS.telegram)),
    whatsapp: whatsappLink(asText(row.whatsapp, DEFAULT_SETTINGS.whatsapp)),
    instagram: isGenericInstagram(instagramRaw)
      ? DEFAULT_SETTINGS.instagram
      : instagramLink(instagramRaw),
    address: asText(row.address, DEFAULT_SETTINGS.address),
    hours: asText(row.hours, DEFAULT_SETTINGS.hours),
  };
}

export async function fetchProducts(): Promise<{
  data: Product[];
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) return { data: [], error: describeSupabaseError(error) };
    return {
      data: (data ?? [])
        .map(normalizeProduct)
        .filter((item): item is Product => Boolean(item)),
      error: null,
    };
  } catch (error) {
    return { data: [], error: describeSupabaseError(error) };
  }
}

export async function fetchReviews(): Promise<{
  data: Review[];
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) return { data: [], error: describeSupabaseError(error) };
    return {
      data: (data ?? [])
        .map(normalizeReview)
        .filter((item): item is Review => Boolean(item)),
      error: null,
    };
  } catch (error) {
    return { data: [], error: describeSupabaseError(error) };
  }
}

export async function fetchSettings(): Promise<{
  data: ShopSettings;
  error: string | null;
}> {
  try {
      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .order("id", { ascending: true })
        .limit(1);

    if (error) return { data: DEFAULT_SETTINGS, error: describeSupabaseError(error) };
    const row = Array.isArray(data) ? data[0] : null;
    return { data: row ? mergeSettings(row) : DEFAULT_SETTINGS, error: null };
  } catch (error) {
    return { data: DEFAULT_SETTINGS, error: describeSupabaseError(error) };
  }
}

export async function insertReview(input: ReviewInput): Promise<{
  data: Review | null;
  error: string | null;
}> {
  try {
    const payload = {
      author_name: input.author_name.trim(),
      model_name: input.model_name?.trim() || null,
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      comment: input.comment.trim(),
    };
    const { data, error } = await supabase
      .from("reviews")
      .insert(payload)
      .select("*")
      .single();
    if (error) return { data: null, error: describeSupabaseError(error) };

    const inserted = normalizeReview(data);
    return {
      data:
        inserted ?? {
          id: `local-${Date.now()}`,
          ...payload,
          created_at: new Date().toISOString(),
        },
      error: null,
    };
  } catch (error) {
    return { data: null, error: describeSupabaseError(error) };
  }
}

export async function deleteReviewById(id: string | number): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id)
      .select("id");
    if (error) return describeSupabaseError(error);
    if (!Array.isArray(data) || data.length === 0) {
      return "Отзыв не найден в базе. Обновите список и попробуйте снова.";
    }
    return null;
  } catch (error) {
    return describeSupabaseError(error);
  }
}

function productPayload(input: ProductInput) {
  return {
    title: input.title.trim(),
    category: input.category.trim(),
    base_price: Math.max(0, Math.round(input.base_price)),
    description: input.description?.trim() || null,
    show_description: input.show_description,
    stock_status: input.stock_status,
    image_url: input.image_url?.trim() || null,
  };
}

export async function createProduct(input: ProductInput): Promise<string | null> {
  try {
    const { error } = await supabase.from("products").insert(productPayload(input));
    return error ? describeSupabaseError(error) : null;
  } catch (error) {
    return describeSupabaseError(error);
  }
}

export async function updateProductById(
  id: string | number,
  patch: Partial<ProductInput>,
): Promise<string | null> {
  try {
    const payload: Row = {};
    if (patch.title !== undefined) payload.title = patch.title.trim();
    if (patch.category !== undefined) payload.category = patch.category.trim();
    if (patch.base_price !== undefined) {
      payload.base_price = Math.max(0, Math.round(patch.base_price));
    }
    if (patch.description !== undefined) {
      payload.description = patch.description?.trim() || null;
    }
    if (patch.show_description !== undefined) {
      payload.show_description = patch.show_description;
    }
    if (patch.stock_status !== undefined) payload.stock_status = patch.stock_status;
    if (patch.image_url !== undefined) {
      payload.image_url = patch.image_url?.trim() || null;
    }

    const { error } = await supabase.from("products").update(payload).eq("id", id);
    return error ? describeSupabaseError(error) : null;
  } catch (error) {
    return describeSupabaseError(error);
  }
}

export async function deleteProductById(id: string | number): Promise<string | null> {
  try {
    const { error } = await supabase.from("products").delete().eq("id", id);
    return error ? describeSupabaseError(error) : null;
  } catch (error) {
    return describeSupabaseError(error);
  }
}

export async function saveSettings(
  input: SettingsInput,
  currentId?: string | number | null,
): Promise<{ data: ShopSettings | null; error: string | null }> {
  try {
    const payload = {
      shop_name: input.shop_name.trim(),
      phone: input.phone.trim(),
      telegram: input.telegram.trim(),
      whatsapp: input.whatsapp.trim(),
      instagram: input.instagram.trim(),
      address: input.address.trim(),
      hours: input.hours.trim(),
    };

    if (currentId !== null && currentId !== undefined) {
      const { data, error } = await supabase
        .from("settings")
        .update(payload)
        .eq("id", currentId)
        .select("id");

      if (error) return { data: null, error: describeSupabaseError(error) };
      if (Array.isArray(data) && data.length > 0) {
        return {
          data: mergeSettings({ ...payload, id: currentId }),
          error: null,
        };
      }
    }

    const { data, error } = await supabase
      .from("settings")
      .insert(payload)
      .select("*")
      .limit(1);

    if (error) return { data: null, error: describeSupabaseError(error) };
    const row = Array.isArray(data) ? data[0] : null;
    return {
      data: row ? mergeSettings(row) : mergeSettings(payload),
      error: null,
    };
  } catch (error) {
    return { data: null, error: describeSupabaseError(error) };
  }
}
