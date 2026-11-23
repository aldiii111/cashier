"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";

interface SearchBarProps
  extends Omit<React.ComponentProps<"input">, "onChange"> {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
  className?: string;
}

function SearchBar({
  value,
  onChange,
  onValueChange,
  placeholder = "Search...",
  className,
  ...props
}: SearchBarProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e);
    onValueChange?.(e.target.value);
  };

  const handleClear = () => {
    onValueChange?.("");
  };

  return (
    <div
      className={cn(
        "flex w-full sm:w-52 items-center gap-2 rounded-xl bg-muted/70 border border-border/40 px-2.5 py-1.5 transition-shadow focus-within:ring-2 focus-within:ring-ring/40",
        className
      )}
    >
      <Search className="size-4 text-muted-foreground shrink-0" />
      <Input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="h-5.5 w-full border-0 bg-transparent p-0 text-xs sm:text-[13px] font-medium text-foreground placeholder:text-muted-foreground shadow-none focus-visible:ring-0 outline-none md:text-[13px]"
        {...props}
      />
      {value && onValueChange && (
        <button
          type="button"
          onClick={handleClear}
          className="size-4 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
        >
          <X className="size-3" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
