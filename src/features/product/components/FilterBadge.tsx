import { cn } from "@/src/lib/utils";

interface FilterBadgeProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

function FilterBadge({
  label,
  isActive = false,
  onClick,
  className,
}: FilterBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-all select-none border cursor-pointer",
        isActive
          ? "bg-primary text-primary-foreground shadow-xs"
          : "text-muted-foreground hover:bg-background/80 hover:text-foreground hover:border-border hover:bg-muted/55",
        className,
      )}
    >
      {label}
    </button>
  );
}

export default FilterBadge;
