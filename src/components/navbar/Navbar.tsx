"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";
import Profile from "./Profile";
import { CartIcon, HistoryIcon, LogoIcon } from "./icon";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Product",
      href: "/product",
      icon: CartIcon,
      isActive: pathname.startsWith("/product"),
    },
    {
      label: "History",
      href: "/history",
      icon: HistoryIcon,
      isActive: pathname.startsWith("/history"),
    },
  ];

  return (
    <header className="glass flex h-14 w-full shrink-0 items-center justify-between gap-2 rounded-lg border border-border px-3.5 sm:h-16 sm:gap-4 sm:px-6">
      <div className="flex items-center">
        <LogoIcon className="size-8 sm:size-9" />
        <span className="font-heading text-h3 font-medium text-foreground select-none">
          ashier
        </span>
      </div>

      <nav className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={cn(
                "relative inline-flex h-9 items-center gap-2 rounded-sm px-3 text-small transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] select-none before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-['']",
                item.isActive
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon />
              <span className="max-sm:hidden">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center">
        <Profile />
      </div>
    </header>
  );
}
