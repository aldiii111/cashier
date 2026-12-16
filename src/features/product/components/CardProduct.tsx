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
        "@container group flex flex-col rounded-lg bg-muted transition-[background-color,border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] select-none hover:bg-foreground/[0.04]",
        className
      )}
    >
      <div className="flex flex-1 flex-col justify-between p-2.5 @min-[14rem]:p-4">
        <div className="relative mb-2.5 aspect-square w-full overflow-hidden rounded-md bg-card @min-[14rem]:mb-4">
          <span
            className={cn(
              "absolute top-2 left-2 z-10 inline-flex h-5 items-center gap-1.5 rounded-sm border px-2 text-[11px] font-medium leading-none",
              isSoldOut
                ? "border-destructive/30 bg-destructive/12 text-foreground"
                : "border-success/30 bg-success/12 text-foreground"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                isSoldOut ? "bg-destructive" : "bg-success"
              )}
            />
            {dish.stock}
          </span>

          {dish.image ? (
            <div className="relative size-full">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className={cn("object-cover", isSoldOut && "opacity-50")}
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

        <div className="flex flex-1 flex-col justify-between gap-2 @min-[14rem]:gap-2.5">
          <h3
            className="line-clamp-2 text-label font-medium leading-snug tracking-normal text-foreground @min-[14rem]:line-clamp-1 @min-[14rem]:text-small"
            title={dish.name}
          >
            {dish.name}
          </h3>

          <div className="mt-auto flex flex-col gap-2 rounded-md bg-card p-1.5 @min-[14rem]:flex-row @min-[14rem]:items-center @min-[14rem]:justify-between @min-[14rem]:p-2">
            <div className="flex items-baseline justify-between gap-1.5 px-1 @min-[14rem]:flex-col @min-[14rem]:justify-center @min-[14rem]:gap-0 @min-[14rem]:pr-0 @min-[14rem]:pl-1">
              <span className="text-label leading-tight text-muted-foreground @min-[14rem]:mb-0.5">
                Price
              </span>
              <span className="text-small font-medium leading-tight text-foreground tabular-nums">
                ${dish.price.toFixed(dish.price % 1 === 0 ? 0 : 1)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart?.(dish)}
              disabled={isSoldOut}
              className={cn(
                "relative inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-sm px-2.5 text-label font-medium whitespace-nowrap transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-[''] @min-[14rem]:w-auto @min-[14rem]:px-3",
                isSoldOut
                  ? "cursor-not-allowed bg-muted text-muted-foreground opacity-40"
                  : "bg-primary text-primary-foreground hover:bg-primary/80 active:scale-[0.97]"
              )}
            >
              <ShoppingCart className="size-4 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardProduct;
