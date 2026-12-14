"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface SearchBarProps
  extends Omit<React.ComponentProps<"input">, "onChange" | "value"> {
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

function SearchBar({
  value,
  onValueChange,
  placeholder = "Search...",
  className,
  ...props
}: SearchBarProps) {
  return (
    <div className={cn("relative w-full sm:w-64", className)}>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-md border border-input bg-card pl-10 pr-10 text-small text-foreground outline-none transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-standard)] placeholder:text-muted-foreground hover:not-focus:border-input/80 focus:border-ring focus:shadow-[0_0_0_1px_var(--ring)]"
        {...props}
      />
      {value && onValueChange && (
        <button
          type="button"
          onClick={() => onValueChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 size-8 -translate-y-1/2 rounded-sm flex items-center justify-center text-muted-foreground hover:bg-foreground/5 hover:text-foreground before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
