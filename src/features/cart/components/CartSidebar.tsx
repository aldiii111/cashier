import { ScrollArea } from "@/src/components/ui/scroll-area";
import CartItem from "./CartItem";
import CartList from "./CartList";
import CustomerInfo from "./CustomerInfo";
import PriceBreakdown from "./PriceBreakdown";
import ProcessButton from "./ProcessButton";
import { Separator } from "@/src/components/ui/separator";
import { DUMMY_CART_ITEMS } from "../data";

/* POS single-viewport panel: header, scrolling list, pinned footer.
   Footer is a bordered block (not Card) so padding is explicit and the
   total never collides with the button. */
function CartSidebar() {
  const cartTotal = DUMMY_CART_ITEMS.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );

  return (
    <aside className="flex w-full shrink-0 flex-col gap-3 overflow-hidden rounded-lg border border-border bg-card p-3 md:w-72 lg:w-80 xl:w-96">
      <div className="flex shrink-0 flex-col gap-2">
        <h2 className="font-heading text-h3 font-medium">Order Detail</h2>
        <div className="rounded-md border border-border p-3">
          <CustomerInfo />
        </div>
      </div>

      <Separator className="shrink-0" />

      <div className="min-h-0 flex-1">
        <ScrollArea className="h-full overscroll-contain [&_[data-slot=scroll-area-viewport]]:pr-1">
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
    </aside>
  );
}

export default CartSidebar;
