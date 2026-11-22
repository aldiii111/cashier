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
          ? "border-primary bg-background text-primary shadow-xs font-semibold hover:bg-background/90"
          : "border-border/40 bg-muted/60 text-foreground/80 hover:bg-muted hover:border-border hover:text-foreground hover:shadow-2xs",
        className,
      )}
    >
      <span>{label}</span>
    </button>
  );
}

export default FilterBadge;
