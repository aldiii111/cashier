"use client";

import { useId } from "react";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import type { OrderType } from "@/src/types";

const FIELD_SHELL =
  "flex min-w-0 flex-col gap-1 rounded-sm border border-input bg-card px-2.5 py-2 transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:not-focus-within:border-input/80 focus-within:border-ring focus-within:shadow-[0_0_0_1px_var(--ring)] has-[:disabled]:bg-muted has-[:disabled]:opacity-50";

const FIELD_LABEL = "truncate text-label leading-none text-muted-foreground";

const FIELD_CONTROL =
  "h-8 w-full min-w-0 gap-1 truncate rounded-none border-0 bg-transparent p-0 text-label font-medium leading-none text-foreground placeholder:text-muted-foreground shadow-none outline-none focus:shadow-none focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed dark:bg-transparent dark:hover:bg-transparent";

const ORDER_TYPES: OrderType[] = ["Dine in", "Take away"];

export interface CustomerInfoProps {
  customerName?: string;
  orderType?: OrderType;
  tableNumber?: string;
  tables?: string[];
  onCustomerNameChange?: (value: string) => void;
  onOrderTypeChange?: (value: OrderType) => void;
  onTableNumberChange?: (value: string) => void;
}

function CustomerInfo({
  customerName,
  orderType,
  tableNumber,
  tables = [],
  onCustomerNameChange,
  onOrderTypeChange,
  onTableNumberChange,
}: CustomerInfoProps) {
  const baseId = useId();
  const customerNameId = `${baseId}-customer-name`;
  const orderTypeId = `${baseId}-order-type`;
  const tableNumberId = `${baseId}-table-number`;
  const isTableDisabled = orderType === "Take away" || tables.length === 0;

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-label font-medium text-foreground">
        Customer Information
      </h3>

      <div className="flex flex-col gap-2">
        <div className={FIELD_SHELL}>
          <Label htmlFor={customerNameId} className={FIELD_LABEL}>
            Customer Name
          </Label>
          <input
            id={customerNameId}
            type="text"
            autoComplete="off"
            value={customerName}
            readOnly={!onCustomerNameChange}
            onChange={(e) => onCustomerNameChange?.(e.target.value)}
            placeholder="Enter customer name"
            className={FIELD_CONTROL}
          />
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <div className={FIELD_SHELL}>
            <Label htmlFor={orderTypeId} className={FIELD_LABEL}>
              Order Type
            </Label>
            <Select<OrderType>
              disabled={!onOrderTypeChange}
              defaultValue="Dine in"
              value={orderType}
              onValueChange={(value) => {
                if (value) onOrderTypeChange?.(value);
              }}
            >
              <SelectTrigger id={orderTypeId} className={FIELD_CONTROL}>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="min-w-[10rem]"
              >
                {ORDER_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className={FIELD_SHELL}>
            <Label htmlFor={tableNumberId} className={FIELD_LABEL}>
              Select Table
            </Label>
            <Select
              value={tableNumber === "" ? null : tableNumber}
              disabled={isTableDisabled || !onTableNumberChange}
              onValueChange={(value) => {
                if (value) onTableNumberChange?.(value);
              }}
            >
              <SelectTrigger id={tableNumberId} className={FIELD_CONTROL}>
                <SelectValue placeholder="Select table" />
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="min-w-[10rem]"
              >
                {tables.map((table) => (
                  <SelectItem key={table} value={table}>
                    {table}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerInfo;
