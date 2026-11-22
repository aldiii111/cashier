import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";

interface CardListProps {
  children: ReactNode;
  isEmpty?: boolean;
}

function CardList({ children, isEmpty = false }: CardListProps) {
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted/60 mb-3">
          <PackageSearch className="size-6 text-muted-foreground/70" />
        </div>
        <p className="text-sm font-semibold text-foreground">No products found</p>
        <p className="text-xs text-muted-foreground/80 mt-1">
          Try adjusting your search or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 pr-3 sm:pr-3.5">
      {children}
    </div>
  );
}

export default CardList;
