import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";
import { ScrollArea } from "@/src/components/ui/scroll-area";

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
    <div className="flex-1 min-h-0 rounded-2xl border border-border/60 bg-card overflow-hidden flex flex-col shadow-xs">
      <div className="grid grid-cols-5 items-center px-4 py-2.5 bg-muted/60 border-b border-border/40 text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0 select-none">
        <div>Invoice</div>
        <div>Date & Time</div>
        <div>Customer</div>
        <div>Payment</div>
        <div className="text-right pr-2">Total</div>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full overscroll-contain">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted/60 mb-3">
                <PackageSearch className="size-6 text-muted-foreground/70" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                No orders found
              </p>
              <p className="text-xs text-muted-foreground/80 mt-1">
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
