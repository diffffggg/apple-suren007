import { useEffect, useState } from "react";
import { DEFAULT_IMAGE } from "@/data/defaults";
import { cn } from "@/lib/utils";

export function ProductImage({
  src,
  alt,
  className,
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [current, setCurrent] = useState(src || DEFAULT_IMAGE);

  useEffect(() => {
    setCurrent(src || DEFAULT_IMAGE);
  }, [src]);

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => {
        if (current !== DEFAULT_IMAGE) setCurrent(DEFAULT_IMAGE);
      }}
      className={cn("select-none object-contain", className)}
    />
  );
}
