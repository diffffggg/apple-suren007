import type { ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface ResponsiveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Закрыть"
      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/60 text-graphite/60 backdrop-blur transition hover:border-gold/30 hover:text-graphite"
    >
      <X size={17} strokeWidth={1.8} />
    </button>
  );
}

export function ResponsiveModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: ResponsiveModalProps) {
  const isMobile = useMediaQuery("(max-width: 767px)");

  if (isMobile) {
    return (
      <Drawer.Root
        open={open}
        onOpenChange={onOpenChange}
        shouldScaleBackground={false}
        repositionInputs
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[80] bg-graphite/35 backdrop-blur-[3px]" />
          <Drawer.Content className="fixed inset-x-0 bottom-0 z-[90] flex max-h-[94dvh] flex-col rounded-t-[32px] border-t border-white/70 bg-ivory outline-none">
            <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-titanium-deep/15" />
            <div className="relative overflow-y-auto px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
              <div className="mx-auto max-w-[560px]">
                <CloseButton onClose={() => onOpenChange(false)} />
                <Drawer.Title className="pr-16 text-[24px] font-semibold leading-tight tracking-[-0.03em] text-graphite">
                  {title}
                </Drawer.Title>
                {description ? (
                  <Drawer.Description className="mt-2 pr-8 text-[13.5px] leading-6 text-graphite/55">
                    {description}
                  </Drawer.Description>
                ) : (
                  <Drawer.Description className="sr-only">
                    {title}
                  </Drawer.Description>
                )}
                <div className="mt-6">{children}</div>
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-graphite/30 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-[90] max-h-[90vh] w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[32px] border border-white/70 bg-ivory p-7 shadow-[0_50px_120px_-40px_rgba(29,29,31,0.55)] outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 sm:p-8",
            className,
          )}
        >
          <CloseButton onClose={() => onOpenChange(false)} />
          <DialogPrimitive.Title className="pr-16 text-[26px] font-semibold leading-tight tracking-[-0.03em] text-graphite">
            {title}
          </DialogPrimitive.Title>
          {description ? (
            <DialogPrimitive.Description className="mt-2 pr-8 text-[14px] leading-6 text-graphite/55">
              {description}
            </DialogPrimitive.Description>
          ) : (
            <DialogPrimitive.Description className="sr-only">
              {title}
            </DialogPrimitive.Description>
          )}
          <div className="mt-6">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
