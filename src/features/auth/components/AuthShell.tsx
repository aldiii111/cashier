import Link from "next/link";
import { LogoIcon } from "@/src/components/navbar/icon";

export interface AuthShellProps {
  title: string;
  switchPrompt: string;
  switchLabel: string;
  switchHref: string;
  children: React.ReactNode;
}

export function AuthShell({
  title,
  switchPrompt,
  switchLabel,
  switchHref,
  children,
}: AuthShellProps) {
  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <div className="mb-1 flex items-center justify-center">
          <LogoIcon className="size-9" />
          <span className="font-heading text-h3 font-medium text-foreground select-none">
            ashier
          </span>
        </div>
        <h1 className="font-heading text-h3 font-medium text-foreground">
          {title}
        </h1>
        <p className="text-label text-muted-foreground">
          {switchPrompt}{" "}
          <Link
            href={switchHref}
            className="relative font-medium text-foreground underline decoration-input underline-offset-4 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:decoration-foreground before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-['']"
          >
            {switchLabel}
          </Link>
        </p>
      </header>

      {children}
    </div>
  );
}
