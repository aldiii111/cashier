"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { CardList, CardProduct, FilterBadge } from "@/src/features/product";
import type { Dish } from "@/src/types";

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

const DUMMY_DISHES: Dish[] = [
  {
    id: "dish-1",
    name: "Grilled Salmon Grain Bowl",
    price: 9.2,
    category: "Nourish Bowls",
    stock: "Sold Out",
    image: "/1.webp",
  },
  {
    id: "dish-2",
    name: "Midnight Berry Acai Bowl",
    price: 7.3,
    category: "Yogurt Bowls",
    stock: "Available",
    image: "/2.webp",
  },
  {
    id: "dish-3",
    name: "Zesty Salmon Salad Bowl",
    price: 11.7,
    category: "Nourish Bowls",
    stock: "Available",
    image: "/1.webp",
  },
  {
    id: "dish-4",
    name: "Sunshine Pitaya Bowl",
    price: 10.5,
    category: "Yogurt Bowls",
    stock: "Available",
    image: "/3.webp",
  },
  {
    id: "dish-5",
    name: "Zen Buddha Bowl",
    price: 11.6,
    category: "Nourish Bowls",
    stock: "Available",
    image: "/2.webp",
  },
  {
    id: "dish-6",
    name: "Garden Chicken Wrap",
    price: 7.2,
    category: "Handhelds & Wraps",
    stock: "Sold Out",
    image: "/3.webp",
  },
  {
    id: "dish-7",
    name: "Berry Starburst Bowl",
    price: 8.3,
    category: "Yogurt Bowls",
    stock: "Sold Out",
    image: "/2.webp",
  },
];

export default function ProductPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Show all");

  const filteredDishes = useMemo(() => {
    return DUMMY_DISHES.filter((dish) => {
      const matchesCategory =
        selectedCategory === "Show all" || dish.category === selectedCategory;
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
          <h2 className="text-md font-semibold">
            Product
          </h2>
        </div>

        <div className="flex w-full sm:w-52 items-center gap-2 rounded-xl bg-muted/70 border border-border/40 px-2.5 py-1.5 transition-shadow focus-within:ring-2 focus-within:ring-ring/40">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-5.5 w-full border-0 bg-transparent p-0 text-xs sm:text-[13px] font-medium text-foreground placeholder:text-muted-foreground shadow-none focus-visible:ring-0 outline-none md:text-[13px]"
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

      <div className="flex-1 min-h-0 overflow-hidden -mr-2.5 sm:-mr-3 pr-1">
        <ScrollArea className="h-full overscroll-contain">
          <CardList isEmpty={filteredDishes.length === 0}>
            {filteredDishes.map((dish) => (
              <CardProduct key={dish.id} dish={dish} />
            ))}
          </CardList>
        </ScrollArea>
      </div>
    </div>
  );
}
