"use client";

import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

/* Field shell: label + control share one bordered surface.
   Padding keeps text clear of the 10px corner radius. */
const FIELD_SHELL =
  "flex min-w-0 flex-col gap-1 rounded-sm border border-input bg-card px-3.5 pb-2 pt-2 transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] focus-within:border-ring focus-within:shadow-[0_0_0_1px_var(--ring)]";

const FIELD_LABEL = "truncate text-label leading-none text-muted-foreground";

const FIELD_CONTROL =
  "h-8 w-full min-w-0 truncate border-0 bg-transparent p-0 text-small font-medium leading-none text-foreground shadow-none focus-visible:outline-none";

function CustomerInfo() {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-label font-medium text-foreground">
        Customer Information
      </h3>

      <div className="flex flex-col gap-2">
        <div className={FIELD_SHELL}>
          <Label htmlFor="customer-name" className={FIELD_LABEL}>
            Customer Name
          </Label>
          <Input
            id="customer-name"
            type="text"
            placeholder="Enter customer name"
            className={FIELD_CONTROL}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className={FIELD_SHELL}>
            <Label htmlFor="order-type" className={FIELD_LABEL}>
              Order Type
            </Label>
            <Select defaultValue="Dine in">
              <SelectTrigger id="order-type" size="sm" className={FIELD_CONTROL}>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="min-w-[10rem]"
              >
                <SelectItem value="Dine in">Dine in</SelectItem>
                <SelectItem value="Take away">Take away</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className={FIELD_SHELL}>
            <Label htmlFor="table-number" className={FIELD_LABEL}>
              Select Table
            </Label>
            <Select defaultValue="Table 06">
              <SelectTrigger id="table-number" size="sm" className={FIELD_CONTROL}>
                <SelectValue placeholder="Select table" />
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="min-w-[10rem]"
              >
                <SelectItem value="Table 01">Table 01</SelectItem>
                <SelectItem value="Table 02">Table 02</SelectItem>
                <SelectItem value="Table 03">Table 03</SelectItem>
                <SelectItem value="Table 04">Table 04</SelectItem>
                <SelectItem value="Table 05">Table 05</SelectItem>
                <SelectItem value="Table 06">Table 06</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerInfo;
