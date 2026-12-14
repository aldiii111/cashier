import { CartSidebar } from "@/src/features/cart";
import Navbar from "@/src/components/navbar/Navbar";

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col gap-2 bg-background p-2 text-foreground sm:gap-3 sm:p-3 md:h-screen md:overflow-hidden">
      <Navbar />
      <div className="flex flex-1 flex-col gap-2 sm:gap-3 md:min-h-0 md:flex-row md:overflow-hidden">
        <main className="flex-1 min-w-0 min-h-0 rounded-lg bg-card border border-border p-4 flex flex-col">
          {children}
        </main>
        <CartSidebar />
      </div>
    </div>
  );
}
