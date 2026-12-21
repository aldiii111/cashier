import type { OrderType } from "@/src/types";

export interface PaymentSummary {
  customerName: string;
  orderType: OrderType;
  tableNumber?: string;
  items: { name: string; quantity: number; lineTotal: number }[];
  total: number;
}
