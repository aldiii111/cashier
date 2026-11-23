import { cn } from "@/src/lib/utils";
import type { Order } from "@/src/types";

interface HistoryItemProps {
  order: Order;
  isSelected?: boolean;
  onSelect?: (order: Order) => void;
  className?: string;
}

function HistoryItem({
  order,
  isSelected = false,
  onSelect,
  className,
}: HistoryItemProps) {
  const isCompleted = order.status === "Completed";

  return (
    <div
      onClick={() => onSelect?.(order)}
      className={cn(
        "grid grid-cols-5 items-center px-4 py-3 text-xs sm:text-[13px] border-b border-border/40 last:border-b-0 transition-colors select-none cursor-pointer",
        isSelected
          ? "bg-muted/70 font-medium"
          : "hover:bg-muted/30 text-foreground",
        className
      )}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-semibold text-foreground truncate">
          #{order.invoiceNum}
        </span>
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "size-1.5 rounded-full shrink-0",
              isCompleted ? "bg-emerald-800" : "bg-red-800"
            )}
          />
          <span
            className={cn(
              "text-[11px]",
              isCompleted ? "text-emerald-800 dark:text-emerald-600" : "text-red-800"
            )}
          >
            {order.status}
          </span>
        </div>
      </div>

      <div className="text-muted-foreground text-xs">
        {order.createdAt}
      </div>

      <div className="flex flex-col gap-0.5 min-w-0 pr-2">
        <span className="font-medium text-foreground truncate">
          {order.customerName}
        </span>
        <span className="text-[11px] text-muted-foreground truncate">
          {order.orderType}
          {order.tableNumber ? ` · ${order.tableNumber}` : ""}
        </span>
      </div>

      <div className="font-medium text-foreground">
        {order.payment}
      </div>

      <div className="text-right font-bold text-foreground pr-2">
        ${order.total.toFixed(2)}
      </div>
    </div>
  );
}

export default HistoryItem;
