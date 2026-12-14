import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { cn } from "@/src/lib/utils";
import type { Dish } from "@/src/types";

interface CardProductProps {
  dish: Dish;
  onAddToCart?: (dish: Dish) => void;
  priority?: boolean;
  className?: string;
}

function CardProduct({
  dish,
  onAddToCart,
  priority = false,
  className,
}: CardProductProps) {
  const isSoldOut = dish.stock === "Sold Out";

  return (
    <div
      className={cn(
        "group flex flex-col justify-between rounded-lg bg-muted p-4 transition-[background-color,border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:bg-foreground/[0.04] select-none",
        className
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-card mb-4">
        <span
          className={cn(
            "absolute top-2 left-2 z-10 inline-flex h-5 items-center gap-1.5 rounded-sm border px-2 text-[11px] font-medium leading-none",
            isSoldOut
              ? "border-destructive/30 bg-destructive/12 text-foreground"
              : "border-success/30 bg-success/12 text-foreground"
          )}
        >
          <span aria-hidden="true" className={cn("size-1.5 rounded-full", isSoldOut ? "bg-destructive" : "bg-success")} />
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
                "object-cover",
                isSoldOut && "opacity-50"
              )}
              priority={priority}
              loading={priority ? "eager" : "lazy"}
            />
            {isSoldOut && (
              <div className="absolute inset-0 bg-background/20" />
            )}
          </div>
        ) : (
          <div className="flex size-full items-center justify-center text-label text-muted-foreground">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 justify-between gap-2.5">
        <h3
          className="text-small font-medium text-foreground line-clamp-1 tracking-normal"
          title={dish.name}
        >
          {dish.name}
        </h3>

        <div className="flex items-center justify-between gap-2 rounded-md bg-card p-2 mt-auto">
          <div className="flex flex-col justify-center pl-1">
            <span className="text-label text-muted-foreground leading-tight mb-0.5">
              Price
            </span>
            <span className="text-small font-medium text-foreground leading-tight tabular-nums">
              ${dish.price.toFixed(dish.price % 1 === 0 ? 0 : 1)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart?.(dish)}
            disabled={isSoldOut}
            className={cn(
              "relative h-8 inline-flex items-center gap-1.5 rounded-sm px-3 text-label font-medium transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']",
              isSoldOut
                ? "cursor-not-allowed bg-muted text-muted-foreground opacity-40"
                : "bg-primary text-primary-foreground hover:bg-primary/80 active:scale-[0.97]"
            )}
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardProduct;
