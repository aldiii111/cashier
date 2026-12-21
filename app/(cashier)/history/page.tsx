"use client";

import { useMemo, useRef, useState } from "react";
import SearchBar from "@/src/components/SearchBar";
import {
  HistoryDetail,
  HistoryItem,
  HistoryList,
  Pagination,
  useHistoryWide,
} from "@/src/features/history";
import { DUMMY_ORDERS } from "@/src/features/history/data";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/src/components/ui/sheet";
import type { Order } from "@/src/types";

function filterOrders(query: string): Order[] {
  const q = query.trim().toLowerCase();
  return DUMMY_ORDERS.filter(
    (order) =>
      !q || [
      order.invoiceNum,
      order.customerName,
      order.orderType,
      order.payment,
    ].some((field) => field.toLowerCase().includes(q)),
  );
}

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string>("order-1");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredOrders = useMemo(
    () => filterOrders(searchQuery),
    [searchQuery],
  );

  const [sheetOpen, setSheetOpen] = useState(false);
  const { ref, isWide } = useHistoryWide(setSheetOpen);
  const returnFocus = useRef<HTMLElement | null>(null);
  const selectedOrder =
    filteredOrders.find((order) => order.id === selectedOrderId) ??
    filteredOrders[0];

  return (
    <div ref={ref} className="@container/history flex min-h-0 flex-1 gap-3 overflow-hidden">
      <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5 overflow-hidden rounded-lg border border-border bg-card p-3 sm:gap-3 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0 p-0.5">
          <div>
            <h1 className="font-heading text-h3 font-medium tracking-tight text-foreground">
              History
            </h1>
          </div>

          <SearchBar
            value={searchQuery}
            onValueChange={(value) => {
              const visible = filterOrders(value);
              setSelectedOrderId(
                visible.find((order) => order.id === selectedOrder?.id)?.id ??
                  visible[0]?.id ??
                  "",
              );
              setSearchQuery(value);
            }}
            placeholder="Search invoice, customer..."
          />
        </div>

        <HistoryList
          isEmpty={filteredOrders.length === 0}
          footer={
            <Pagination
              currentPage={currentPage}
              totalPages={10}
              onPageChange={setCurrentPage}
            />
          }
        >
          {filteredOrders.map((order) => (
            <HistoryItem
              key={order.id}
              order={order}
              isSelected={order.id === selectedOrder?.id}
              onSelect={(selected, trigger) => {
                setSelectedOrderId(selected.id);
                if (ref.current && ref.current.getBoundingClientRect().width < 1100) {
                  returnFocus.current = trigger;
                  setSheetOpen(true);
                }
              }}
            />
          ))}
        </HistoryList>
      </main>
      <aside
        aria-label="Transaction detail"
        className="hidden min-h-0 w-[380px] shrink-0 overflow-y-auto overscroll-contain rounded-lg border border-border bg-card @min-[1100px]/history:block"
      >
        {selectedOrder ? (
          <HistoryDetail order={selectedOrder} />
        ) : (
          <p className="p-6 text-small text-muted-foreground">
            No orders found. Try another search.
          </p>
        )}
      </aside>
      {!isWide && (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent
            finalFocus={returnFocus}
            className="gap-0 data-[side=right]:w-full data-[side=right]:max-w-none sm:data-[side=right]:max-w-[420px]"
          >
            <SheetHeader className="shrink-0 border-b border-border pr-12">
              <SheetTitle>Transaction detail</SheetTitle>
              <SheetDescription>
                Items, totals and payment information.
              </SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {selectedOrder ? (
                <HistoryDetail order={selectedOrder} />
              ) : (
                <p className="p-6 text-small text-muted-foreground">
                  No orders found. Try another search.
                </p>
              )}
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
