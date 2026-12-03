import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/components/ProductImage";
import { ResponsiveModal } from "@/components/site/ResponsiveModal";
import { useStore } from "@/contexts/StoreContext";
import { PRODUCT_CATEGORIES } from "@/data/defaults";
import { STOCK_META } from "@/lib/format";
import type { Product, ProductInput, StockStatus } from "@/lib/types";
import { AdminField, AdminSwitch } from "./AdminUi";

interface FormState {
  title: string;
  category: string;
  price: string;
  description: string;
  showDescription: boolean;
  stockStatus: StockStatus;
  imageUrl: string;
}

const EMPTY: FormState = {
  title: "",
  category: "iPhone",
  price: "",
  description: "",
  showDescription: true,
  stockStatus: "in_stock",
  imageUrl: "",
};

export function ProductFormSheet({
  open,
  onOpenChange,
  product,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}) {
  const { addProduct, editProduct } = useStore();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSaving(false);
    setForm(
      product
        ? {
            title: product.title,
            category: product.category,
            price: String(Math.round(product.base_price)),
            description: product.description ?? "",
            showDescription: product.show_description,
            stockStatus: product.stock_status,
            imageUrl: product.image_url ?? "",
          }
        : EMPTY,
    );
  }, [open, product]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (form.title.trim().length < 2) {
      setError("Укажите название модели — минимум 2 символа.");
      return;
    }
    if (!form.price.trim()) {
      setError("Укажите цену в рублях.");
      return;
    }
    const price = Number(form.price.replace(/\s/g, "").replace(",", "."));
    if (!Number.isFinite(price) || price < 0) {
      setError("Укажите корректную цену в рублях.");
      return;
    }

    const input: ProductInput = {
      title: form.title.trim(),
      category: form.category,
      base_price: Math.round(price),
      description: form.description.trim() || null,
      show_description: form.showDescription,
      stock_status: form.stockStatus,
      image_url: form.imageUrl.trim() || null,
    };

    setSaving(true);
    const message = product
      ? await editProduct(product.id, input)
      : await addProduct(input);
    setSaving(false);

    if (message) {
      setError(message);
      return;
    }

    onOpenChange(false);
    toast.success(product ? "Товар обновлён." : "Товар добавлен.");
  };

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title={product ? "Изменить товар" : "Новый товар"}
      description="Позиция появится в каталоге сразу после сохранения."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <AdminField label="Название модели" htmlFor="product-title">
          <input
            id="product-title"
            value={form.title}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, title: event.target.value }))
            }
            placeholder="iPhone 17 Pro Max 256 ГБ"
            maxLength={120}
            className="lux-input"
          />
        </AdminField>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AdminField label="Категория" htmlFor="product-category">
            <select
              id="product-category"
              value={form.category}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, category: event.target.value }))
              }
              className="lux-input"
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </AdminField>

          <AdminField label="Цена, ₽" htmlFor="product-price">
            <input
              id="product-price"
              type="number"
              min={0}
              step={100}
              value={form.price}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, price: event.target.value }))
              }
              placeholder="159990"
              inputMode="numeric"
              className="lux-input"
            />
          </AdminField>
        </div>

        <AdminField
          label="Описание"
          htmlFor="product-description"
          hint="Показывается в карточке только при включённом переключателе ниже."
        >
          <textarea
            id="product-description"
            value={form.description}
            onChange={(event) =>
              setForm((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
            placeholder="Титан пустынного золота, дисплей 6,9″, камера 48 Мп."
            rows={3}
            maxLength={400}
            className="lux-input resize-none leading-6"
          />
        </AdminField>

        <div className="flex items-center justify-between rounded-2xl border border-gold/15 bg-white/40 px-4 py-3">
          <div>
            <p className="text-[11.5px] font-semibold text-graphite">
              Показывать описание
            </p>
            <p className="mt-0.5 text-[10px] text-graphite/40">
              Выключите, если карточке нужен только заголовок.
            </p>
          </div>
          <AdminSwitch
            checked={form.showDescription}
            onChange={() =>
              setForm((prev) => ({
                ...prev,
                showDescription: !prev.showDescription,
              }))
            }
            label="Показывать описание"
            showLabel={false}
          />
        </div>

        <AdminField label="Статус наличия" htmlFor="product-status">
          <select
            id="product-status"
            value={form.stockStatus}
            onChange={(event) =>
              setForm((prev) => ({
                ...prev,
                stockStatus: event.target.value as StockStatus,
              }))
            }
            className="lux-input"
          >
            {(Object.keys(STOCK_META) as StockStatus[]).map((status) => (
              <option key={status} value={status}>
                {STOCK_META[status].label}
              </option>
            ))}
          </select>
        </AdminField>

        <AdminField
          label="Ссылка на фото"
          htmlFor="product-image"
          hint="Оставьте пустым — покажем студийное фото iPhone из комплекта сайта."
        >
          <input
            id="product-image"
            value={form.imageUrl}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, imageUrl: event.target.value }))
            }
            placeholder="https://..."
            inputMode="url"
            className="lux-input"
          />
        </AdminField>

        <div className="flex items-center gap-3 rounded-2xl border border-gold/15 bg-white/35 p-3">
          <div className="h-[64px] w-[54px] shrink-0 rounded-xl bg-gradient-to-br from-white to-champagne/40 p-1">
            <ProductImage
              src={form.imageUrl.trim() || undefined}
              alt="Предпросмотр товара"
              className="h-full w-full"
            />
          </div>
          <p className="text-[10.5px] leading-5 text-graphite/45">
            Так фото будет выглядеть в карточке. Если ссылка не откроется,
            автоматически подставится студийное фото.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-destructive/20 bg-[#fbf0ed] px-4 py-3 text-[11.5px] leading-5 text-destructive">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="btn-glass inline-flex h-12 items-center justify-center rounded-full text-[12.5px] font-semibold text-graphite/70"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={saving}
            className="btn-graphite inline-flex h-12 items-center justify-center gap-2 rounded-full text-[12.5px] font-semibold disabled:cursor-wait disabled:opacity-70"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : null}
            {saving ? "Сохраняем..." : "Сохранить"}
          </button>
        </div>
      </form>
    </ResponsiveModal>
  );
}
