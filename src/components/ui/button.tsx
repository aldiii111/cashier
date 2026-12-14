import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

/* DESIGN.md §1: 32px controls in dashboards. The pseudo-element keeps a
   44px hit area so touch targets still pass WCAG 2.5.8. */
const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent whitespace-nowrap select-none font-medium tracking-normal transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] before:absolute before:inset-x-0 before:top-1/2 before:h-11 before:-translate-y-1/2 before:content-[''] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "bg-transparent text-foreground shadow-[inset_0_0_0_1px_var(--input)] hover:bg-foreground/5",
        accent: "bg-accent-fill text-accent-fill-foreground hover:bg-accent-fill/90",
        ghost: "bg-transparent text-foreground hover:bg-foreground/5",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "rounded-none border-0 text-ring underline decoration-transparent decoration-1 underline-offset-4 hover:decoration-current active:scale-100 before:hidden",
      },
      size: {
        default: "h-8 px-3.5 text-label",
        sm: "h-7 px-3 text-[13px]",
        xs: "h-6 px-2.5 text-label [&_svg:not([class*='size-'])]:size-3",
        lg: "h-9 px-4 text-label",
        icon: "size-8",
        "icon-sm": "size-7",
        "icon-xs": "size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
