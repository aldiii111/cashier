"use client";

import { useMemo, useState } from "react";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import {
  CardList,
  CardProduct,
  FilterBadge,
} from "@/src/features/product";
import SearchBar from "@/src/components/SearchBar";
import { CATEGORIES, DUMMY_DISHES } from "@/src/features/product/data";

const SHOW_ALL = "Show all";

export default function ProductPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(SHOW_ALL);

  const filteredDishes = useMemo(() => {
    return DUMMY_DISHES.filter((dish) => {
      const matchesCategory =
        selectedCategory === SHOW_ALL || dish.category === selectedCategory;
      const matchesSearch = dish.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex flex-1 flex-col gap-2 sm:gap-2.5 min-h-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 shrink-0 p-0.5">
        <div>
          <h1 className="font-heading text-h3 font-medium tracking-tight">
            Product
          </h1>
        </div>

        <SearchBar
          value={searchQuery}
          onValueChange={setSearchQuery}
          placeholder="Search..."
        />
      </div>

      <div className="-mx-1.5 -my-1 flex shrink-0 items-center gap-2 overflow-x-auto overflow-y-hidden scroll-px-1.5 px-1.5 py-1.5 touch-pan-x no-scrollbar">
        {[SHOW_ALL, ...CATEGORIES].map((category) => (
          <FilterBadge
            key={category}
            label={category}
            isActive={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          />
        ))}
      </div>

      <div className="-mr-2.5 min-h-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full overscroll-contain [&_[data-slot=scroll-area-viewport]]:pr-2.5">
          <CardList isEmpty={filteredDishes.length === 0}>
            {filteredDishes.map((dish, index) => (
              <CardProduct key={dish.id} dish={dish} priority={index === 0} />
            ))}
          </CardList>
        </ScrollArea>
      </div>
    </div>
  );
}
