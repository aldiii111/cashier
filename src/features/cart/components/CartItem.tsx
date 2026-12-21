"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType;
  onIncrease?: (dishId: string) => void;
  onDecrease?: (dishId: string) => void;
  onRemove?: (dishId: string) => void;
}

function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const { dish, quantity, notes } = item;
  const total = dish.price * quantity;

  return (
    <div className="flex gap-3 rounded-sm border border-border bg-card p-3 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-input">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-card">
        {dish.image ? (
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="56px"
            className="object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-label text-muted-foreground">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-1 min-w-0 flex-col justify-between gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-small font-medium text-foreground tracking-normal">
              {dish.name}
            </h3>
            {notes && (
              <p className="truncate text-label text-muted-foreground">
                {notes}
              </p>
            )}
          </div>

          {onRemove && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => onRemove(dish.id)}
              className="text-muted-foreground hover:text-destructive"
              aria-label="Remove item"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => onDecrease?.(dish.id)}
              disabled={quantity <= 1 || !onDecrease}
              className="bg-muted"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </Button>

            <span className="min-w-5 text-center text-label font-medium text-foreground tabular-nums">
              {quantity}
            </span>

            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => onIncrease?.(dish.id)}
              disabled={!onIncrease}
              className="bg-primary text-primary-foreground hover:bg-primary/80"
              aria-label="Increase quantity"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </Button>
          </div>

          <span className="text-label font-medium text-foreground tabular-nums">
            ${total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
