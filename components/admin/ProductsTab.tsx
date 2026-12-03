import { useEffect, useState } from "react";
import {
  Loader2,
  PackageOpen,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/components/ProductImage";
import { useStore } from "@/contexts/StoreContext";
import { STOCK_META } from "@/lib/format";
import type { Product, ProductInput, StockStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AdminErrorBanner, AdminSwitch } from "./AdminUi";
import { ProductFormSheet } from "./ProductFormSheet";

function ProductRow({
  product,
  onEdit,
  onDelete,
  deleting,
  onQuickUpdate,
}: {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string | number) => void;
  deleting: boolean;
  onQuickUpdate: (
    id: string | number,
    patch: Partial<ProductInput>,
  ) => Promise<string | null>;
}) {
  const [price, setPrice] = useState(String(Math.round(product.base_price)));
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setPrice(String(Math.round(product.base_price)));
  }, [product.base_price]);

  const commitPrice = async () => {
    if (!price.trim()) {
      setPrice(String(Math.round(product.base_price)));
      return;
    }
    const value = Math.max(0, Math.round(Number(price) || 0));
    if (value === Math.round(product.base_price)) {
      setPrice(String(value));
      return;
    }
    setBusy(true);
    const error = await onQuickUpdate(product.id, { base_price: value });
    setBusy(false);
    if (error) setPrice(String(Math.round(product.base_price)));
    else setPrice(String(value));
  };

  return (
    <div className="admin-card p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="h-[68px] w-[56px] shrink-0 rounded-xl bg-gradient-to-br from-white to-champagne/35 p-1.5">
            <ProductImage
              src={product.image_url}
              alt={product.title}
              className="h-full w-full"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-graphite">
              {product.title}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-gold/20 bg-white/50 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-gold-deep/70">
                {product.category}
              </span>
              <span className="text-[9px] text-graphite/30">
                #{String(product.id).slice(0, 8)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <div className="relative col-span-2 sm:col-span-1">
            <input
              type="number"
              min={0}
              step={100}
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              onBlur={() => void commitPrice()}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  (event.target as HTMLInputElement).blur();
                }
              }}
              aria-label={`Цена ${product.title}`}
              className="h-10 w-full rounded-xl border border-gold/20 bg-white/60 py-0 pl-3 pr-7 text-right text-[12.5px] font-semibold text-graphite outline-none transition focus:border-gold/50 focus:bg-white sm:w-[132px]"
            />
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-graphite/35">
              {busy ? <Loader2 size={11} className="animate-spin" /> : "₽"}
            </span>
          </div>

          <select
            value={product.stock_status}
            onChange={(event) =>
              void onQuickUpdate(product.id, {
                stock_status: event.target.value as StockStatus,
              })
            }
            aria-label={`Статус ${product.title}`}
            className="col-span-2 h-10 w-full rounded-xl border border-gold/20 bg-white/60 px-2.5 text-[11px] font-medium text-graphite outline-none transition focus:border-gold/50 sm:col-span-1 sm:w-[210px]"
          >
            {(Object.keys(STOCK_META) as StockStatus[]).map((status) => (
              <option key={status} value={status}>
                {STOCK_META[status].label}
              </option>
            ))}
          </select>

          <div className="flex h-10 items-center rounded-xl border border-gold/15 bg-white/40 px-3">
            <AdminSwitch
              checked={product.show_description}
              onChange={() =>
                void onQuickUpdate(product.id, {
                  show_description: !product.show_description,
                })
              }
              label="Описание"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onEdit(product)}
              aria-label={`Изменить ${product.title}`}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/20 bg-white/60 text-graphite/50 transition hover:border-gold/40 hover:text-graphite"
            >
              <Pencil size={15} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(product.id)}
              disabled={deleting}
              aria-label={`Удалить ${product.title}`}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-destructive/15 bg-white/60 text-destructive/60 transition hover:border-destructive/30 hover:text-destructive"
            >
              {deleting ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Trash2 size={15} strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductsTab() {
  const {
    adminProducts,
    errors,
    loading,
    refreshProducts,
    editProduct,
    removeProduct,
  } = useStore();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<string | number | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setFormOpen(true);
  };

  const quickUpdate = async (
    id: string | number,
    patch: Partial<ProductInput>,
  ) => {
    const error = await editProduct(id, patch);
    if (error) {
      toast.error(error);
      void refreshProducts();
    } else {
      toast.success("Сохранено.");
    }
    return error;
  };

  const confirmDelete = async (id: string | number) => {
    setDeletingId(id);
    const error = await removeProduct(id);
    setDeletingId(null);
    if (error) toast.error(error);
    else toast.success("Товар удалён.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[19px] font-semibold tracking-[-0.025em] text-graphite">
            Товары{" "}
            <span className="ml-1 text-[13px] font-medium text-graphite/35">
              {adminProducts.length}
            </span>
          </h2>
          <p className="mt-1 text-[11px] text-graphite/45">
            Цена и статус меняются прямо в списке — без открытия формы.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn-graphite inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[12px] font-semibold"
        >
          <Plus size={15} strokeWidth={1.9} />
          Добавить товар
        </button>
      </div>

      {errors.products ? (
        <AdminErrorBanner
          title="Нет доступа к таблице products"
          message={errors.products}
          onRetry={() => void refreshProducts()}
        />
      ) : null}

      {loading.products && adminProducts.length === 0 ? (
        <div className="space-y-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="admin-card flex animate-pulse items-center gap-3 p-4"
            >
              <div className="h-[68px] w-[56px] rounded-xl bg-titanium/40" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/2 rounded-full bg-titanium/40" />
                <div className="h-2.5 w-1/4 rounded-full bg-titanium/30" />
              </div>
            </div>
          ))}
        </div>
      ) : adminProducts.length === 0 ? (
        <div className="admin-card flex flex-col items-center justify-center rounded-[26px] px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/20 bg-champagne/40 text-gold-deep">
            <PackageOpen size={22} strokeWidth={1.5} />
          </span>
          <p className="mt-4 text-[16px] font-semibold tracking-[-0.02em]">
            Пока нет товаров в базе
          </p>
          <p className="mt-1.5 max-w-[320px] text-[11.5px] leading-5 text-graphite/45">
            Добавьте первую позицию — она сразу появится в каталоге на сайте.
          </p>
          <button
            type="button"
            onClick={openAdd}
            className="btn-graphite mt-5 inline-flex h-11 items-center gap-2 rounded-full px-5 text-[12px] font-semibold"
          >
            <Plus size={15} />
            Добавить товар
          </button>
        </div>
      ) : (
        <div className={cn("space-y-3", loading.products && "opacity-70")}>
          {adminProducts.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onEdit={openEdit}
              onDelete={(id) => void confirmDelete(id)}
              deleting={deletingId === product.id}
              onQuickUpdate={quickUpdate}
            />
          ))}
        </div>
      )}

      <ProductFormSheet
        open={formOpen}
        onOpenChange={setFormOpen}
        product={editing}
      />
    </div>
  );
}
