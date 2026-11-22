import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { cn } from "@/src/lib/utils";
import type { Dish } from "@/src/types";

interface CardProductProps {
  dish: Dish;
  onAddToCart?: (dish: Dish) => void;
  className?: string;
}

function CardProduct({ dish, onAddToCart, className }: CardProductProps) {
  const isSoldOut = dish.stock === "Sold Out";

  return (
    <div
      className={cn(
        "group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-2.5 sm:p-3 transition-colors hover:border-border select-none [transform:translateZ(0)]",
        className
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted/40 mb-2.5">
        <span
          className={cn(
            "absolute top-2 left-2 z-10 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-white tracking-wide",
            isSoldOut ? "bg-red-500" : "bg-emerald-500"
          )}
        >
          {dish.stock}
        </span>

        {dish.image ? (
          <div className="relative size-full">
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={cn(
                "object-cover transition-transform duration-200 group-hover:scale-105",
                isSoldOut && "opacity-50"
              )}
              loading="eager"
            />
            {isSoldOut && (
              <div className="absolute inset-0 bg-background/20" />
            )}
          </div>
        ) : (
          <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <h3
          className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1 leading-snug px-0.5"
          title={dish.name}
        >
          {dish.name}
        </h3>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-muted/70 p-1.5 mt-auto">
          <div className="flex flex-col justify-center pl-1">
            <span className="text-[10px] text-muted-foreground uppercase font-medium leading-tight mb-0.5">
              Price
            </span>
            <span className="text-xs sm:text-sm font-bold text-foreground leading-tight">
              ${dish.price.toFixed(dish.price % 1 === 0 ? 0 : 1)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart?.(dish)}
            disabled={isSoldOut}
            className={cn(
              "h-8 inline-flex items-center gap-1.5 rounded-lg border border-border/80 px-2.5 text-xs font-medium transition-colors select-none",
              isSoldOut
                ? "opacity-50 cursor-not-allowed bg-muted/40 text-muted-foreground border-border/40"
                : "bg-background text-foreground hover:bg-background/69 active:scale-95 cursor-pointer shadow-2xs"
            )}
          >
            <ShoppingCart className="size-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardProduct;
