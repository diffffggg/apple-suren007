import { useEffect, useState, type FormEvent } from "react";
import { Loader2, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/contexts/StoreContext";
import type { SettingsInput } from "@/lib/types";
import { AdminErrorBanner, AdminField, AdminHint } from "./AdminUi";

function toForm(value: SettingsInput): SettingsInput {
  return {
    shop_name: value.shop_name,
    phone: value.phone,
    telegram: value.telegram,
    whatsapp: value.whatsapp,
    instagram: value.instagram,
    address: value.address,
    hours: value.hours,
  };
}

export function SettingsTab() {
  const { settings, errors, refreshSettings, updateSettings } = useStore();
  const [form, setForm] = useState<SettingsInput>(() => toForm(settings));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(toForm(settings));
  }, [settings]);

  const update = (key: keyof SettingsInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!form.shop_name.trim()) {
      setError("Укажите название магазина.");
      return;
    }
    if (!form.phone.trim()) {
      setError("Укажите телефон магазина.");
      return;
    }

    setSaving(true);
    const message = await updateSettings({
      ...form,
      shop_name: form.shop_name.trim(),
      phone: form.phone.trim(),
      telegram: form.telegram.trim(),
      whatsapp: form.whatsapp.trim(),
      instagram: form.instagram.trim(),
      address: form.address.trim(),
      hours: form.hours.trim(),
    });
    setSaving(false);

    if (message) {
      setError(message);
      return;
    }

    toast.success("Контакты обновлены на сайте.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <h2 className="text-[19px] font-semibold tracking-[-0.025em] text-graphite">
          Контакты магазина
        </h2>
        <p className="mt-1 text-[11px] text-graphite/45">
          Эти данные видны в шапке шторки, блоке контактов и футере.
        </p>
      </div>

      {errors.settings ? (
        <AdminErrorBanner
          title="Нет доступа к таблице settings"
          message={errors.settings}
          onRetry={() => void refreshSettings()}
        />
      ) : null}

      <section className="admin-card p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-deep/65">
          Магазин
        </p>
        <div className="mt-4">
          <AdminField label="Телефон" htmlFor="settings-phone">
            <input
              id="settings-phone"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="+7 (918) 034-99-59"
              inputMode="tel"
              maxLength={30}
              className="lux-input"
            />
          </AdminField>
        </div>
      </section>

      <section className="admin-card p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-deep/65">
          Мессенджеры и соцсети
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <AdminField
            label="Telegram"
            htmlFor="settings-telegram"
            hint="Ссылка вида https://t.me/Suren_700"
          >
            <input
              id="settings-telegram"
              value={form.telegram}
              onChange={(event) => update("telegram", event.target.value)}
              placeholder="https://t.me/Suren_700"
              inputMode="url"
              maxLength={200}
              className="lux-input"
            />
          </AdminField>
          <AdminField
            label="WhatsApp"
            htmlFor="settings-whatsapp"
            hint="Ссылка вида https://wa.me/79180349959"
          >
            <input
              id="settings-whatsapp"
              value={form.whatsapp}
              onChange={(event) => update("whatsapp", event.target.value)}
              placeholder="https://wa.me/79180349959"
              inputMode="url"
              maxLength={200}
              className="lux-input"
            />
          </AdminField>
          <AdminField
            label="Instagram"
            htmlFor="settings-instagram"
            hint="Ссылка или @никнейм"
            className="sm:col-span-2"
          >
            <input
              id="settings-instagram"
              value={form.instagram}
              onChange={(event) => update("instagram", event.target.value)}
              placeholder="https://www.instagram.com/apple_suren_007/"
              inputMode="url"
              maxLength={200}
              className="lux-input"
            />
          </AdminField>
        </div>
        <div className="mt-4">
          <AdminHint>
            Эти ссылки подставляются в кнопки «Написать нам» и в шторку заказа
            вместе с готовым текстом сообщения.
          </AdminHint>
        </div>
      </section>

      <section className="admin-card p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-deep/65">
          Адрес и часы
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <AdminField label="Адрес" htmlFor="settings-address">
            <input
              id="settings-address"
              value={form.address}
              onChange={(event) => update("address", event.target.value)}
              placeholder="г. Сочи, ул. Навагинская, 9"
              maxLength={160}
              className="lux-input"
            />
          </AdminField>
          <AdminField label="Часы работы" htmlFor="settings-hours">
            <input
              id="settings-hours"
              value={form.hours}
              onChange={(event) => update("hours", event.target.value)}
              placeholder="Ежедневно 10:00–21:00"
              maxLength={120}
              className="lux-input"
            />
          </AdminField>
        </div>
      </section>

      {error ? (
        <div className="rounded-2xl border border-destructive/20 bg-[#fbf0ed] px-4 py-3 text-[11.5px] leading-5 text-destructive">
          {error}
        </div>
      ) : null}

      <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={() => {
            setForm(toForm(settings));
            setError(null);
          }}
          className="btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[12px] font-semibold text-graphite/60"
        >
          <RotateCcw size={14} />
          Сбросить
        </button>
        <button
          type="submit"
          disabled={saving}
          className="btn-graphite inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[12.5px] font-semibold disabled:cursor-wait disabled:opacity-70"
        >
          {saving ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Save size={15} />
          )}
          {saving ? "Сохраняем..." : "Сохранить контакты"}
        </button>
      </div>
    </form>
  );
}
