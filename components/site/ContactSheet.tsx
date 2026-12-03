import type { ReactNode } from "react";
import { ArrowUpRight, Clock, Instagram, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/contexts/StoreContext";
import {
  buildGeneralMessage,
  copyText,
  instagramHandle,
  phoneLink,
  shopContactLinks,
  telegramHandle,
  telegramLink,
  whatsappLink,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import { BottomSheet } from "./BottomSheet";

function ContactRow({
  href,
  icon,
  label,
  value,
  tone,
  onClick,
  external = true,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  tone: "telegram" | "whatsapp" | "instagram" | "phone";
  onClick?: () => void;
  external?: boolean;
}) {
  const tones = {
    telegram: "bg-[#229ED9]/12 text-[#1B7FAE]",
    whatsapp: "bg-[#25D366]/14 text-[#1E8E4E]",
    instagram:
      "bg-gradient-to-br from-[#F58529]/15 via-[#DD2A7B]/15 to-[#8134AF]/15 text-[#B0317E]",
    phone: "bg-gold/12 text-gold-deep",
  };

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={onClick}
      className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/45 p-3.5 backdrop-blur transition hover:border-gold/30 hover:bg-white/70"
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
          tones[tone],
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-graphite">
          {label}
        </span>
        <span className="block truncate text-[10.5px] text-graphite/45">
          {value}
        </span>
      </span>
      <ArrowUpRight
        size={16}
        className="shrink-0 text-gold-deep/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-deep"
      />
    </a>
  );
}

export function ContactSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { settings } = useStore();
  const links = shopContactLinks(settings);
  const message = buildGeneralMessage();

  const handleTelegram = () => {
    void copyText(message);
    toast("Текст скопирован", {
      description: "Вставьте его в чат Telegram — мы сразу ответим.",
    });
  };

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="Напишите нам"
      description="Ответим, подберём модель и проверим устройство при вас."
    >
      <div className="grid gap-2.5">
        <ContactRow
          href={telegramLink(settings.telegram, message)}
          icon={<Send size={17} strokeWidth={1.8} />}
          label="Telegram"
          value={`@${telegramHandle(settings.telegram)}`}
          tone="telegram"
          onClick={handleTelegram}
        />
        <ContactRow
          href={whatsappLink(settings.whatsapp, message)}
          icon={
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden>
              <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.25-8.24 8.25Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.18-.48-.3Z" />
            </svg>
          }
          label="WhatsApp"
          value={settings.phone}
          tone="whatsapp"
        />
        <ContactRow
          href={links.phone}
          icon={<Phone size={17} strokeWidth={1.8} />}
          label="Позвонить"
          value={settings.phone}
          tone="phone"
          external={false}
        />
        <ContactRow
          href={links.instagram}
          icon={<Instagram size={17} strokeWidth={1.8} />}
          label="Instagram"
          value={instagramHandle(settings.instagram)}
          tone="instagram"
        />
      </div>

      <div className="mt-4 rounded-2xl border border-gold/15 bg-[#f7f3ec]/80 p-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold-deep">
            <MapPin size={15} strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-gold-deep/60">
              Магазин
            </p>
            <p className="mt-1 text-[12.5px] font-medium leading-5 text-graphite/80">
              {settings.address}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-gold/10 pt-3 text-[11px] text-graphite/50">
          <Clock size={13} className="text-gold-deep/60" />
          {settings.hours}
        </div>
      </div>
    </BottomSheet>
  );
}
