import { cn } from "@/src/lib/utils";
import type { Order } from "@/src/types";

export const HISTORY_GRID =
  "grid items-center px-4 grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 @min-[28rem]:grid-cols-[8rem_minmax(0,1fr)_6rem] @min-[28rem]:gap-x-4 @min-[44rem]:grid-cols-[6rem_8rem_minmax(0,1fr)_5rem_6rem]";

interface HistoryItemProps {
  order: Order;
  isSelected?: boolean;
  onSelect?: (order: Order, trigger: HTMLButtonElement) => void;
  className?: string;
}

function HistoryItem({
  order,
  isSelected = false,
  onSelect,
  className,
}: HistoryItemProps) {
  const isCompleted = order.status === "Completed";

  const cells = (
    <>
      <span className="col-start-1 row-start-1 flex min-w-0 items-center gap-1.5 @min-[44rem]:col-auto @min-[44rem]:row-auto">
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            isCompleted
              ? "bg-success"
              : "border-[1.5px] border-destructive bg-transparent"
          )}
        />
        <span className="truncate font-medium">#{order.invoiceNum}</span>
        <span className="sr-only">{order.status}</span>
      </span>

      <span className="col-start-1 row-start-3 truncate text-muted-foreground @min-[28rem]:row-start-2 @min-[44rem]:col-auto @min-[44rem]:row-auto">
        {order.createdAt}
      </span>

      <span className="col-span-2 row-start-2 flex min-w-0 items-baseline gap-1.5 @min-[28rem]:col-span-1 @min-[28rem]:col-start-2 @min-[28rem]:row-span-2 @min-[28rem]:row-start-1 @min-[28rem]:flex-col @min-[28rem]:items-stretch @min-[28rem]:justify-center @min-[28rem]:gap-0.5 @min-[44rem]:col-auto @min-[44rem]:row-span-1 @min-[44rem]:row-auto @min-[44rem]:flex-row @min-[44rem]:items-baseline @min-[44rem]:justify-start @min-[44rem]:gap-1.5">
        <span className="truncate font-medium">{order.customerName}</span>
        <span className="truncate text-muted-foreground">
          {order.orderType}
          {order.tableNumber ? ` · ${order.tableNumber}` : ""}
        </span>
      </span>

      <span className="col-start-2 row-start-3 truncate text-right @min-[28rem]:col-start-3 @min-[28rem]:row-start-2 @min-[44rem]:col-auto @min-[44rem]:row-auto @min-[44rem]:text-left">
        {order.payment}
      </span>

      <span className="col-start-2 row-start-1 truncate text-right font-medium tabular-nums @min-[28rem]:col-start-3 @min-[44rem]:col-auto @min-[44rem]:row-auto">
        ${order.total.toFixed(2)}
      </span>
    </>
  );

  const rowClass = cn(
    HISTORY_GRID,
    "min-h-12 border-b border-border py-2 text-label tabular-nums transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] last:border-b-0 @min-[44rem]:py-0",
    isSelected
      ? "bg-accent text-accent-foreground"
      : "text-foreground hover:bg-muted",
    className
  );

  if (!onSelect) {
    return <div className={rowClass}>{cells}</div>;
  }

  return (
    <button
      type="button"
      onClick={(event) => onSelect(order, event.currentTarget)}
      aria-pressed={isSelected}
      className={cn(rowClass, "w-full text-left")}
    >
      {cells}
    </button>
  );
}

export default HistoryItem;
