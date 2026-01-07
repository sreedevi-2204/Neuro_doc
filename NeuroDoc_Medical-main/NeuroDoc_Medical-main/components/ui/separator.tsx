"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        // Gradient + glow theme
        "shrink-0 rounded-full",
        "data-[orientation=horizontal]:h-[2px] data-[orientation=horizontal]:w-full data-[orientation=horizontal]:bg-gradient-to-r data-[orientation=horizontal]:from-blue-200 data-[orientation=horizontal]:via-blue-400 data-[orientation=horizontal]:to-blue-200",
        "data-[orientation=vertical]:w-[2px] data-[orientation=vertical]:h-full data-[orientation=vertical]:bg-gradient-to-b data-[orientation=vertical]:from-blue-200 data-[orientation=vertical]:via-blue-400 data-[orientation=vertical]:to-blue-200",
        "shadow-[0_0_10px_rgba(147,197,253,0.4)]",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
