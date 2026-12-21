"use client";

import { useRef, useState } from "react";
import { PaymentDialog, type PaymentSummary } from "@/src/features/payment";
import { Button } from "@/src/components/ui/button";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import CartItem from "./CartItem";
import CartList from "./CartList";
import ClearCartDialog from "./ClearCartDialog";
import CustomerInfo from "./CustomerInfo";
import MobileCartSheet from "./MobileCartSheet";
import PriceBreakdown from "./PriceBreakdown";
import ProcessButton from "./ProcessButton";
import { DUMMY_CART_ITEMS, DUMMY_TABLES } from "../data";

function isMobileViewport() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function CartSidebar({ tables = DUMMY_TABLES }: { tables?: string[] }) {
  const items = DUMMY_CART_ITEMS;
  const customerName = "";
  const orderType = "Dine in";
  const tableNumber = "";
  const total = items.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0,
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const canProcess = items.length > 0;
  const summary: PaymentSummary = {
    customerName,
    orderType,
    tableNumber,
    total,
    items: items.map(({ dish, quantity }) => ({
      name: dish.name,
      quantity,
      lineTotal: dish.price * quantity,
    })),
  };
  const [sheetOpen, setSheetOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);

  const waitingForPaymentRef = useRef(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileHeadingRef = useRef<HTMLHeadingElement>(null);
  const desktopHeadingRef = useRef<HTMLHeadingElement>(null);
  const desktopProcessRef = useRef<HTMLButtonElement>(null);
  const clearTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isEmpty = items.length === 0;

  function handleProcessOrder() {
    if (!canProcess) return;

    if (isMobileViewport()) {
      waitingForPaymentRef.current = true;
      setSheetOpen(false);
      return;
    }

    setPaymentOpen(true);
  }

  function handleMobileSheetClosed() {
    if (waitingForPaymentRef.current) {
      waitingForPaymentRef.current = false;
      setPaymentOpen(true);
    }
  }

  function getMobileSheetFinalFocus() {
    if (waitingForPaymentRef.current) return false;
    return isMobileViewport()
      ? mobileTriggerRef.current
      : desktopHeadingRef.current;
  }

  function getClearReturnFocus() {
    const trigger = clearTriggerRef.current;
    if (
      trigger?.isConnected &&
      !trigger.disabled &&
      trigger.getClientRects().length > 0
    ) {
      return trigger;
    }

    return isMobileViewport()
      ? mobileHeadingRef.current
      : desktopHeadingRef.current;
  }

  function getPaymentReturnFocus() {
    return isMobileViewport() ? false : desktopProcessRef.current;
  }

  function handlePaymentCancel() {
    setPaymentOpen(false);

    if (isMobileViewport()) {
      setSheetOpen(true);
    }
  }

  const clearAction = (
    <Button
      variant="ghost"
      size="sm"
      disabled={isEmpty}
      onClick={(event) => {
        clearTriggerRef.current = event.currentTarget;
        setClearOpen(true);
      }}
    >
      Clear
    </Button>
  );

  const orderDetails = (
    <>
      <div className="shrink-0 rounded-md border border-border p-2.5 lg:p-3">
        <CustomerInfo
          tables={tables}
          customerName={customerName}
          orderType={orderType}
          tableNumber={tableNumber}
        />
      </div>

      <div className="-mr-2.5 min-h-0 flex-1">
        <ScrollArea className="h-full overscroll-contain [&_[data-slot=scroll-area-scrollbar]]:visible [&_[data-slot=scroll-area-scrollbar]]:opacity-100 [&_[data-slot=scroll-area-viewport]]:pr-2.5">
          <CartList isEmpty={isEmpty}>
            {items.map((item) => (
              <CartItem key={item.dish.id} item={item} />
            ))}
          </CartList>
        </ScrollArea>
      </div>
    </>
  );

  return (
    <>
      <MobileCartSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onCloseComplete={handleMobileSheetClosed}
        itemCount={itemCount}
        total={total}
        triggerRef={mobileTriggerRef}
        headingRef={mobileHeadingRef}
        finalFocus={getMobileSheetFinalFocus}
        headerAction={clearAction}
      >
        {orderDetails}

        <div className="flex shrink-0 flex-col gap-3 rounded-md border border-border p-3">
          <PriceBreakdown total={total} />
          <ProcessButton
            total={total}
            disabled={!canProcess}
            onProcess={handleProcessOrder}
          />
        </div>
      </MobileCartSheet>

      <aside className="hidden min-h-0 shrink-0 flex-col gap-3 overflow-hidden rounded-lg border border-border bg-card p-3 md:flex md:w-72 lg:w-80 xl:w-96">
        <div className="flex shrink-0 items-center justify-between">
          <h2
            ref={desktopHeadingRef}
            tabIndex={-1}
            className="font-heading text-h3 font-medium"
          >
            {isEmpty ? "Cart is empty" : "Order Detail"}
          </h2>
          {clearAction}
        </div>

        {orderDetails}

        <div className="flex shrink-0 flex-col gap-3 rounded-md border border-border p-3">
          <PriceBreakdown total={total} />
          <ProcessButton
            ref={desktopProcessRef}
            total={total}
            disabled={!canProcess}
            onProcess={handleProcessOrder}
          />
        </div>
      </aside>

      <ClearCartDialog
        open={clearOpen}
        onOpenChange={setClearOpen}
        canConfirm={false}
        returnFocus={getClearReturnFocus}
        onConfirm={() => {
          setClearOpen(false);
        }}
      />

      {paymentOpen && (
        <PaymentDialog
          summary={summary}
          returnFocus={getPaymentReturnFocus}
          onCancel={handlePaymentCancel}
        />
      )}
    </>
  );
}

export default CartSidebar;
