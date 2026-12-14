import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/src/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
"block w-full h-12 px-4 rounded-sm border border-input bg-card text-body text-foreground outline-none transition-[border-color,box-shadow,background-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] placeholder:text-muted-foreground placeholder:opacity-100 hover:not-disabled:not-focus:border-foreground/28 focus:border-ring focus:shadow-[0_0_0_1px_var(--ring)] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-muted aria-invalid:border-destructive aria-invalid:shadow-[0_0_0_1px_var(--destructive)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
