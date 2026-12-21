import Navbar from "@/src/components/navbar/Navbar";

export default function CashierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex h-dvh flex-col gap-2 overflow-hidden bg-background p-2 text-foreground sm:gap-3 sm:p-3">
      <Navbar />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}
