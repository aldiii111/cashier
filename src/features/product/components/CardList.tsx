import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";

interface CardListProps {
  children: ReactNode;
  isEmpty?: boolean;
}

function CardList({ children, isEmpty = false }: CardListProps) {
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex size-12 items-center justify-center rounded-md bg-muted mb-3">
          <PackageSearch className="size-6 text-muted-foreground" aria-hidden="true" />
        </div>
        <p className="text-small font-medium text-foreground">No products found</p>
        <p className="text-label text-muted-foreground mt-1">
          Try adjusting your search or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="@container max-md:pb-16">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 @min-[36rem]:grid-cols-3 @min-[50rem]:grid-cols-4">
        {children}
      </div>
    </div>
  );
}

export default CardList;
