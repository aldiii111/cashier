import type { Order } from "@/src/types";
import { cn } from "@/src/lib/utils";

const money = (value: number) => `$${value.toFixed(2)}`;

export default function HistoryDetail({ order }: { order: Order }) {
  const summary = [
    ["Subtotal", order.subtotal],
    ["Discount", order.discount],
    ["Tax", order.tax],
  ] as const;

  return (
    <article className="space-y-5 p-4 text-small">
      <header className="space-y-2">
        <h2 className="font-heading text-h3 font-medium">
          Invoice #{order.invoiceNum}
        </h2>
        <p
          className={cn(
            "text-label font-medium",
            order.status === "Completed" ? "text-success" : "text-destructive",
          )}
        >
          {order.status}
        </p>
        <p className="text-label text-muted-foreground">{order.createdAt}</p>
      </header>

      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
        <dt className="text-muted-foreground">Customer</dt>
        <dd className="break-words text-right">{order.customerName}</dd>
        <dt className="text-muted-foreground">Order type</dt>
        <dd className="text-right">{order.orderType}</dd>
        {order.tableNumber && (
          <>
            <dt className="text-muted-foreground">Table</dt>
            <dd className="text-right">{order.tableNumber}</dd>
          </>
        )}
      </dl>

      <section className="border-y border-border py-4" aria-label="Order items">
        <ul className="space-y-4">
          {order.items.map((item) => (
            <li key={item.id} className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                <span className="min-w-0 break-words font-medium">
                  {item.quantity} × {item.dishName}
                </span>
                <span className="shrink-0 tabular-nums">
                  {money(item.lineTotal)}
                </span>
              </div>
              <p className="text-label text-muted-foreground">
                {money(item.unitPrice)} each
              </p>
              {item.notes && (
                <p className="break-words text-label text-muted-foreground">
                  Note: {item.notes}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <dl className="space-y-2 tabular-nums">
        {summary.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>
              {value === undefined
                ? "Not available"
                : `${label === "Discount" && value > 0 ? "−" : ""}${money(value)}`}
            </dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-border pt-3 text-body font-medium">
          <dt>Total</dt>
          <dd>{money(order.total)}</dd>
        </div>
      </dl>

      <dl className="space-y-2 border-t border-border pt-4">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Payment</dt>
          <dd>{order.payment}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Cashier ID</dt>
          <dd className="min-w-0 break-words text-right">{order.cashierId}</dd>
        </div>
      </dl>
    </article>
  );
}
