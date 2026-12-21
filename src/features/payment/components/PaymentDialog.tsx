"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog";
import type { PaymentMethod } from "@/src/types";
import type { PaymentSummary } from "../types";
import CashPayment from "./CashPayment";
import QrisPayment from "./QrisPayment";

export interface PaymentDialogProps {
  summary: PaymentSummary;
  onCancel: () => void;
  returnFocus?: () => HTMLElement | null | false;
}

export default function PaymentDialog({
  summary,
  onCancel,
  returnFocus,
}: PaymentDialogProps) {
  const [open, setOpen] = useState(true);
  const [method, setMethod] = useState<PaymentMethod>("Cash");
  const [amount, setAmount] = useState("");

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(nextOpen) => {
        if (!nextOpen) onCancel();
      }}
    >
      <DialogContent
        showCloseButton={false}
        finalFocus={returnFocus}
        className="flex h-[calc(100dvh-2rem)] max-h-[44rem] min-h-0 flex-col gap-3 overflow-hidden p-4 sm:max-w-md"
      >
        <div className="shrink-0 space-y-2">
          <DialogTitle>Payment</DialogTitle>
          <DialogDescription>Review order and payment details.</DialogDescription>
        </div>
        <ScrollArea className="h-0 min-h-0 flex-1 overscroll-contain [&_[data-slot=scroll-area-viewport]]:pr-3 [&_[data-slot=scroll-area-scrollbar]]:opacity-100 [&_[data-slot=scroll-area-scrollbar]]:visible">
          <div className="space-y-4 pb-1 text-small">
            <p className="wrap-anywhere">
              {summary.customerName ? `${summary.customerName} · ` : ""}
              {summary.orderType}
              {summary.tableNumber ? ` · ${summary.tableNumber}` : ""}
            </p>
            <ScrollArea className="h-32 min-h-0 [&_[data-slot=scroll-area-viewport]]:pr-3 [&_[data-slot=scroll-area-scrollbar]]:opacity-100 [&_[data-slot=scroll-area-scrollbar]]:visible">
              <div className="space-y-2">
                {summary.items.map((item, index) => (
                  <p key={index} className="flex justify-between gap-3">
                    <span className="min-w-0 wrap-anywhere">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      ${item.lineTotal.toFixed(2)}
                    </span>
                  </p>
                ))}
              </div>
            </ScrollArea>
            <p className="text-h3 font-medium tabular-nums">
              Total ${summary.total.toFixed(2)}
            </p>
            <div className="flex gap-2">
              {(["Cash", "Qris"] as const).map((value) => (
                <Button
                  key={value}
                  variant={method === value ? "default" : "secondary"}
                  aria-pressed={method === value}
                  onClick={() => setMethod(value)}
                >
                  {value === "Qris" ? "QRIS" : value}
                </Button>
              ))}
            </div>
            {method === "Cash" ? (
              <CashPayment amount={amount} disabled={false} onChange={setAmount} />
            ) : (
              <QrisPayment />
            )}
          </div>
        </ScrollArea>
        <div className="grid shrink-0 gap-2 border-t border-border pt-3">
          <p className="text-label text-muted-foreground">
            Payment connection pending.
          </p>
          <Button disabled>Confirm payment</Button>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
