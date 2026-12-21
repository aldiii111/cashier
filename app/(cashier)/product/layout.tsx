import { CartSidebar } from "@/src/features/cart";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden sm:gap-3 md:flex-row">
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-card p-3 sm:p-4">
        {children}
      </main>
      <CartSidebar />
    </div>
  );
}
