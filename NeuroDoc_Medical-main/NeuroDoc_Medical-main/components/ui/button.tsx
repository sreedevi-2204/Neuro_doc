import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none focus-visible:ring-4 focus-visible:ring-blue-300 focus-visible:ring-offset-2 shadow-md",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] shadow-blue-100",
        destructive:
          "bg-red-500 text-white hover:bg-red-600 active:scale-[0.98] focus-visible:ring-red-300",
        outline:
          "border border-blue-300 bg-white text-blue-700 hover:bg-blue-50 active:scale-[0.98]",
        secondary:
          "bg-blue-100 text-blue-800 hover:bg-blue-200 active:scale-[0.98]",
        ghost:
          "text-blue-700 hover:bg-blue-50 active:bg-blue-100 active:scale-[0.98]",
        link: "text-blue-600 underline-offset-4 hover:underline font-medium",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3 text-sm rounded-lg",
        lg: "h-12 px-8 text-base rounded-xl",
        icon: "size-10 rounded-full",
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
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
