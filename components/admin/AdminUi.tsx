import type { ReactNode } from "react";
import { AlertTriangle, Info, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminField({
  label,
  htmlFor,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="lux-label">
        {label}
      </label>
      {children}
      {hint ? (
        <p className="mt-1.5 text-[10.5px] leading-4 text-graphite/35">{hint}</p>
      ) : null}
    </div>
  );
}

export function AdminSwitch({
  checked,
  onChange,
  label,
  disabled,
  showLabel = true,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
  showLabel?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className="inline-flex items-center gap-2 text-[11px] font-medium text-graphite/55 transition hover:text-graphite disabled:opacity-50"
    >
      <span
        className={cn(
          "relative h-[22px] w-[38px] rounded-full border transition-colors duration-300",
          checked
            ? "border-gold/40 bg-gradient-to-r from-[#3b3935] to-[#1d1d1f]"
            : "border-titanium/80 bg-titanium/60",
        )}
      >
        <span
          className={cn(
            "absolute top-[2px] h-4 w-4 rounded-full bg-white shadow-[0_1px_3px_rgba(29,29,31,0.3)] transition-all duration-300",
            checked ? "left-[18px]" : "left-[2px]",
          )}
        />
      </span>
      {showLabel ? label : null}
    </button>
  );
}

export function AdminErrorBanner({
  message,
  onRetry,
  title = "Нет доступа к таблице",
}: {
  message: string;
  onRetry?: () => void;
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-destructive/20 bg-[#fbf0ed] p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle size={15} strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold text-destructive">{title}</p>
          <p className="mt-1 text-[11px] leading-5 text-destructive/75">
            {message}
          </p>
          <p className="mt-1 text-[10px] leading-4 text-graphite/40">
            Готовый скрипт доступа лежит в файле supabase/setup.sql.
          </p>
        </div>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-destructive/20 bg-white/60 px-3 text-[10px] font-medium text-destructive transition hover:bg-white"
          >
            <RefreshCw size={11} />
            Повторить
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function AdminHint({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-gold/20 bg-champagne/25 px-4 py-3">
      <Info size={14} className="mt-0.5 shrink-0 text-gold-deep/70" />
      <p className="text-[11px] leading-5 text-graphite/60">{children}</p>
    </div>
  );
}
