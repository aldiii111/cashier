"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { CardList, CardProduct, FilterBadge } from "@/src/features/product";

const CATEGORIES = [
  "Show all",
  "Nourish Bowls",
  "Yogurt Bowls",
  "Handhelds & Wraps",
  "Small Bites & Sides",
  "Desserts",
  "Signature Coffee",
  "Bundles",
];

export default function ProductPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Show all");

  return (
    <div className="flex flex-1 flex-col gap-3 sm:gap-4 min-h-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0 p-0.5">
        <div>
          <h2 className="text-md font-semibold">
            Product
          </h2>
        </div>

        <div className="relative w-full sm:w-44">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-8 text-xs sm:text-sm bg-background/60 rounded-lg transition-shadow focus-within:ring-2 focus-within:ring-ring/40"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 shrink-0">
        {CATEGORIES.map((category) => (
          <FilterBadge
            key={category}
            label={category}
            isActive={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          />
        ))}
      </div>

      <ScrollArea className="flex-1 min-h-0 pr-1">
        <CardList isEmpty={false}>
          <CardProduct />
        </CardList>
      </ScrollArea>
    </div>
  );
}
