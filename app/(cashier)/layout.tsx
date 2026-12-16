import { CartSidebar } from "@/src/features/cart";
import Navbar from "@/src/components/navbar/Navbar";

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-dvh flex-col gap-2 overflow-hidden bg-background p-2 text-foreground sm:gap-3 sm:p-3">
      <Navbar />
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden sm:gap-3 md:flex-row">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-card p-3 sm:p-4">
          {children}
        </main>
        <CartSidebar />
      </div>
    </div>
  );
}
