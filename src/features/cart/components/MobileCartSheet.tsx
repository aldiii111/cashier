"use client";

import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";

export interface MobileCartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCloseComplete?: () => void;
  itemCount: number;
  total: number;
  headerAction?: React.ReactNode;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  finalFocus?: () => HTMLElement | null | false;
  children: React.ReactNode;
}

function MobileCartSheet({
  open,
  onOpenChange,
  onCloseComplete,
  itemCount,
  total,
  headerAction,
  triggerRef,
  headingRef,
  finalFocus,
  children,
}: MobileCartSheetProps) {
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        onOpenChange(false);
      }
    }

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () =>
      desktopQuery.removeEventListener("change", handleDesktopChange);
  }, [onOpenChange]);

  const formattedTotal = total.toFixed(2);

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(nextOpen) => {
        if (!nextOpen) {
          onCloseComplete?.();
        }
      }}
    >
      <SheetTrigger
        render={
          <button
            ref={triggerRef}
            type="button"
            aria-label={`Open order detail, ${itemCount} items, total $${formattedTotal}`}
            className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-12 items-center gap-2.5 rounded-md bg-primary px-4 text-label font-medium text-primary-foreground shadow-lg transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none md:hidden"
          />
        }
      >
        <ShoppingCart className="size-4" aria-hidden="true" />
        Order · {itemCount} · ${formattedTotal}
      </SheetTrigger>

      <SheetContent
        side="right"
        initialFocus={headingRef}
        finalFocus={finalFocus}
        className="min-h-0 gap-3 overflow-hidden border-border bg-card p-3 text-card-foreground"
      >
        <div className="mr-10 flex shrink-0 items-center justify-between">
          <SheetTitle ref={headingRef} tabIndex={-1}>
            Order Detail
          </SheetTitle>
          {headerAction}
        </div>

        {children}
      </SheetContent>
    </Sheet>
  );
}

export default MobileCartSheet;
