"use client";

import { useMemo, useState } from "react";
import { SearchBar } from "@/src/features/product";
import {
  HistoryItem,
  HistoryList,
  Pagination,
} from "@/src/features/history";
import type { Order } from "@/src/types";

const DUMMY_ORDERS: Order[] = [
  {
    id: "order-1",
    invoiceNum: "0231",
    customerName: "Angelina Jolie",
    orderType: "Dine in",
    tableNumber: "Table 06",
    status: "Completed",
    payment: "Cash",
    items: [
      {
        id: "item-1",
        dishId: "dish-1",
        dishName: "Zesty Salmon Bowl",
        unitPrice: 14.5,
        quantity: 1,
        notes: "No Tomato · Extra Mayo",
      },
    ],
    subtotal: 40.6,
    discount: 5.0,
    tax: 9.0,
    total: 44.6,
    cashierId: "cashier-1",
    createdAt: "12 Nov, 14:20",
  },
  {
    id: "order-2",
    invoiceNum: "0230",
    customerName: "Brad Pitt",
    orderType: "Dine in",
    tableNumber: "Table 02",
    status: "Completed",
    payment: "Qris",
    items: [
      {
        id: "item-2",
        dishId: "dish-2",
        dishName: "Midnight Berry Acai Bowl",
        unitPrice: 7.3,
        quantity: 2,
      },
    ],
    subtotal: 21.0,
    discount: 0,
    tax: 2.1,
    total: 23.1,
    cashierId: "cashier-1",
    createdAt: "12 Nov, 14:05",
  },
  {
    id: "order-3",
    invoiceNum: "0229",
    customerName: "Leonardo DiCaprio",
    orderType: "Take away",
    status: "Completed",
    payment: "Cash",
    items: [
      {
        id: "item-3",
        dishId: "dish-3",
        dishName: "Grilled Salmon Grain Bowl",
        unitPrice: 9.2,
        quantity: 1,
      },
    ],
    subtotal: 9.2,
    discount: 0,
    tax: 0,
    total: 9.2,
    cashierId: "cashier-1",
    createdAt: "12 Nov, 13:48",
  },
  {
    id: "order-4",
    invoiceNum: "0228",
    customerName: "Emma Stone",
    orderType: "Dine in",
    tableNumber: "Table 04",
    status: "Refunded",
    payment: "Qris",
    items: [
      {
        id: "item-4",
        dishId: "dish-4",
        dishName: "Zen Buddha Bowl",
        unitPrice: 11.6,
        quantity: 1,
      },
    ],
    subtotal: 11.6,
    discount: 0,
    tax: 1.0,
    total: 12.6,
    cashierId: "cashier-1",
    createdAt: "12 Nov, 13:15",
  },
  {
    id: "order-5",
    invoiceNum: "0227",
    customerName: "Tom Hardy",
    orderType: "Take away",
    status: "Completed",
    payment: "Cash",
    items: [
      {
        id: "item-5",
        dishId: "dish-5",
        dishName: "Sunshine Pitaya Bowl",
        unitPrice: 10.5,
        quantity: 3,
      },
    ],
    subtotal: 31.5,
    discount: 3.0,
    tax: 2.8,
    total: 31.3,
    cashierId: "cashier-1",
    createdAt: "12 Nov, 12:50",
  },
];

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
    <div className="flex flex-1 flex-col gap-2.5 sm:gap-3 min-h-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0 p-0.5">
        <div>
          <h2 className="text-md font-semibold text-foreground">
            History
          </h2>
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
