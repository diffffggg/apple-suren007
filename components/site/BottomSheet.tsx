import type { ReactNode } from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";

export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      shouldScaleBackground={false}
      repositionInputs
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-[70] bg-graphite/35 backdrop-blur-[3px]" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-[80] flex max-h-[94dvh] flex-col rounded-t-[32px] border-t border-white/70 bg-ivory outline-none">
          <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-titanium-deep/15" />
          <div className="relative overflow-y-auto px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5 sm:px-7">
            <div className="mx-auto max-w-[600px]">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Закрыть"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/60 text-graphite/55 backdrop-blur transition hover:border-gold/30 hover:text-graphite"
              >
                <X size={17} strokeWidth={1.8} />
              </button>
              <Drawer.Title className="pr-16 text-[23px] font-semibold leading-tight tracking-[-0.035em] text-graphite">
                {title}
              </Drawer.Title>
              {description ? (
                <Drawer.Description className="mt-2 pr-8 text-[13px] leading-6 text-graphite/55">
                  {description}
                </Drawer.Description>
              ) : (
                <Drawer.Description className="sr-only">
                  {title}
                </Drawer.Description>
              )}
              <div className="mt-5">{children}</div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
