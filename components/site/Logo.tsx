import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex select-none items-baseline gap-1.5 leading-none",
        compact ? "text-[19px]" : "text-[21px] sm:text-[23px]",
        className,
      )}
    >
      <span className="font-semibold tracking-[-0.045em] text-graphite">
        Apple
      </span>
      <span className="font-serif text-[1.24em] italic leading-[0.8] tracking-[-0.01em] gold-text">
        Suren
      </span>
    </span>
  );
}
