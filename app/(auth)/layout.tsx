export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-4 py-10 text-foreground sm:px-6">
      <main className="w-full max-w-sm">{children}</main>
    </div>
  );
}
