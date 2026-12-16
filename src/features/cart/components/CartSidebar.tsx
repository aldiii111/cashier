"use client";

import { ShoppingCart } from "lucide-react";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import { useIsMobile } from "@/src/hooks/use-mobile";
import CartItem from "./CartItem";
import CartList from "./CartList";
import CustomerInfo from "./CustomerInfo";
import PriceBreakdown from "./PriceBreakdown";
import ProcessButton from "./ProcessButton";
import { DUMMY_CART_ITEMS, DUMMY_TABLES } from "../data";

function CartPanelBody({ cartTotal }: { cartTotal: number }) {
  return (
    <>
      <div className="shrink-0 rounded-md border border-border p-2.5 lg:p-3">
        <CustomerInfo tables={DUMMY_TABLES} />
      </div>

      <div className="-mr-2.5 min-h-0 flex-1">
        <ScrollArea className="h-full overscroll-contain [&_[data-slot=scroll-area-viewport]]:pr-2.5">
          <CartList isEmpty={DUMMY_CART_ITEMS.length === 0}>
            {DUMMY_CART_ITEMS.map((item) => (
              <CartItem key={item.dish.id} item={item} />
            ))}
          </CartList>
        </ScrollArea>
      </div>

      <div className="flex shrink-0 flex-col gap-3 rounded-md border border-border p-3">
        <PriceBreakdown total={cartTotal} />
        <ProcessButton total={cartTotal} />
      </div>
    </>
  );
}

function CartSidebar() {
  const isMobile = useIsMobile();

  const cartTotal = DUMMY_CART_ITEMS.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );
  const itemCount = DUMMY_CART_ITEMS.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger
          render={
            <button
              type="button"
              aria-label={`Open order detail, ${itemCount} items, total $${cartTotal.toFixed(2)}`}
              className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-12 items-center gap-2.5 rounded-md bg-primary px-4 text-label font-medium text-primary-foreground shadow-lg transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none hover:bg-primary/90 active:scale-[0.97] md:hidden"
            />
          }
        >
          <ShoppingCart className="size-4 shrink-0" aria-hidden="true" />
          <span>Order</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-primary-foreground/18 px-1.5 text-[12px] leading-none tabular-nums">
            {itemCount}
          </span>
          <span className="tabular-nums">${cartTotal.toFixed(2)}</span>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="gap-3 border-border bg-card p-3 text-card-foreground"
        >
          <SheetTitle className="mr-10 self-start shrink-0 font-heading text-h3 font-medium leading-[1.2]">
            Order Detail
          </SheetTitle>
          <CartPanelBody cartTotal={cartTotal} />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside className="hidden shrink-0 flex-col gap-3 overflow-hidden rounded-lg border border-border bg-card p-3 md:flex md:w-72 lg:w-80 xl:w-96">
      <h2 className="shrink-0 font-heading text-h3 font-medium">
        Order Detail
      </h2>
      <CartPanelBody cartTotal={cartTotal} />
    </aside>
  );
}

export default CartSidebar;
