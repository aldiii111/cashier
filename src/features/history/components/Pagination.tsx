import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-2 border-t border-border/40 bg-card text-xs text-muted-foreground shrink-0 select-none",
        className
      )}
    >
      <span>
        Page {currentPage} of {totalPages}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange?.(Math.max(currentPage - 1, 1))}
          disabled={currentPage <= 1}
          className="size-7 rounded-lg border border-border/40 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange?.(p)}
            className={cn(
              "size-7 rounded-lg text-xs font-medium transition-colors cursor-pointer",
              p === currentPage
                ? "bg-primary text-primary-foreground font-semibold"
                : "border border-border/40 hover:bg-muted text-foreground"
            )}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange?.(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage >= totalPages}
          className="size-7 rounded-lg border border-border/40 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
