"use client";

import { useMemo, useState } from "react";
import SearchBar from "@/src/components/SearchBar";
import {
  HistoryItem,
  HistoryList,
  Pagination,
} from "@/src/features/history";
import { DUMMY_ORDERS } from "@/src/features/history/data";

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string>("order-1");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredOrders = useMemo(() => {
    return DUMMY_ORDERS.filter((order) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        order.invoiceNum.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.orderType.toLowerCase().includes(q) ||
        order.payment.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2.5 max-md:pb-14 sm:gap-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0 p-0.5">
        <div>
          <h1 className="font-heading text-h3 font-medium tracking-tight text-foreground">
            History
          </h1>
        </div>

        <SearchBar
          value={searchQuery}
          onValueChange={setSearchQuery}
          placeholder="Search invoice, customer..."
        />
      </div>

      <HistoryList
        isEmpty={filteredOrders.length === 0}
        footer={
          <Pagination
            currentPage={currentPage}
            totalPages={1}
            onPageChange={setCurrentPage}
          />
        }
      >
        {filteredOrders.map((order) => (
          <HistoryItem
            key={order.id}
            order={order}
            isSelected={order.id === selectedOrderId}
            onSelect={(selected) => setSelectedOrderId(selected.id)}
          />
        ))}
      </HistoryList>
    </div>
  );
}
