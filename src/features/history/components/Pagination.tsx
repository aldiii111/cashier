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
        "flex h-12 shrink-0 select-none items-center justify-between border-t border-border bg-card px-4 text-label text-muted-foreground",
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
          aria-label="Previous page"
          className="relative flex size-8 items-center justify-center rounded-sm text-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-muted before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-[''] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange?.(p)}
            className={cn(
              "relative size-8 shrink-0 rounded-sm text-label font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']",
              p !== currentPage && "hidden sm:inline-block",
              p === currentPage
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted text-foreground"
            )}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange?.(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="relative flex size-8 items-center justify-center rounded-sm text-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-muted before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-[''] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
