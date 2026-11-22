import { CartSidebar } from "@/src/features/cart";
import Navbar from "@/src/components/navbar/Navbar";

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-screen overflow-hidden flex-col bg-sidebar text-foreground p-2 sm:p-3 gap-2 sm:gap-3">
      <Navbar />
      <div className="flex flex-1 flex-col md:flex-row gap-2 sm:gap-3 min-h-0 overflow-hidden">
        <main className="flex-1 min-w-0 min-h-0 rounded-xl bg-popover p-2.5 sm:p-3 shadow-xs flex flex-col">
          {children}
        </main>
        <CartSidebar />
      </div>
    </div>
  );
}
