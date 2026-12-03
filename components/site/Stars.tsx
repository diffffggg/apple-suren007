import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({
  value,
  size = 15,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <span
      className={cn("inline-flex items-center gap-0.5 text-gold", className)}
      aria-label={`Оценка ${value} из 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          strokeWidth={1.4}
          className={star <= rounded ? "fill-current" : "fill-transparent text-titanium-deep/20"}
        />
      ))}
    </span>
  );
}

const RATING_WORDS: Record<number, string> = {
  1: "Слабо",
  2: "Так себе",
  3: "Нормально",
  4: "Хорошо",
  5: "Отлично",
};

export function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Ваша оценка"
        className="flex items-center justify-center gap-2"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= shown;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`Оценка ${star} из 5`}
              onMouseEnter={() => setHovered(star)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(0)}
              onClick={() => onChange(star)}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300",
                active
                  ? "scale-105 bg-champagne/60 text-gold shadow-[0_8px_24px_-14px_rgba(184,146,90,0.8)]"
                  : "text-titanium-deep/20 hover:bg-champagne/30 hover:text-gold/60",
              )}
            >
              <Star
                size={28}
                strokeWidth={1.2}
                className={active ? "fill-current" : "fill-transparent"}
              />
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-gold-deep/70">
        {shown} из 5 · {RATING_WORDS[shown] ?? "Выберите оценку"}
      </p>
    </div>
  );
}
