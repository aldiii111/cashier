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
      aria-pressed={isActive}
      className={cn(
        "relative inline-flex h-8 items-center whitespace-nowrap rounded-sm px-3 text-label font-medium select-none transition-[color,background-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-standard)] before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']",
        isActive
          ? "bg-card text-foreground shadow-sm"
          : "bg-transparent text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <span>{label}</span>
    </button>
  );
}

export default FilterBadge;
