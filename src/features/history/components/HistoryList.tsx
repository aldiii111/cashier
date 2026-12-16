import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { cn } from "@/src/lib/utils";
import { HISTORY_GRID } from "./HistoryItem";

interface HistoryListProps {
  children: ReactNode;
  isEmpty?: boolean;
  footer?: ReactNode;
}

function HistoryList({
  children,
  isEmpty = false,
  footer,
}: HistoryListProps) {
  return (
    <div className="@container flex-1 min-h-0 rounded-lg bg-card border border-border overflow-hidden flex flex-col">
      <div
        className={cn(
          HISTORY_GRID,
          "hidden h-10 shrink-0 select-none border-b border-border bg-muted text-label font-medium text-muted-foreground @min-[28rem]:grid"
        )}
      >
        <span className="truncate">Invoice</span>
        <span className="hidden truncate @min-[44rem]:block">Date & Time</span>
        <span className="truncate">Customer</span>
        <span className="hidden truncate @min-[44rem]:block">Payment</span>
        <span className="truncate text-right">Total</span>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full overscroll-contain">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-md bg-muted mb-3">
                <PackageSearch
                  className="size-6 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <p className="text-small font-medium text-foreground">
                No orders found
              </p>
              <p className="text-label text-muted-foreground mt-1 max-w-[40ch] mx-auto">
                There are no transaction records matching your query.
              </p>
            </div>
          ) : (
            <div className="flex flex-col">{children}</div>
          )}
        </ScrollArea>
      </div>

      {footer}
    </div>
  );
}

export default HistoryList;
