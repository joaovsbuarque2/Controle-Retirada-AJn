"use client"

import { cn } from "@/lib/utils"
import { forwardRef, type HTMLAttributes } from "react"

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-surface rounded-radius-xl border border-border shadow-sm",
          hover && "cursor-pointer transition-all duration-150 hover:shadow-md hover:border-border/50 hover:-translate-y-0.5",
          className
        )}
        {...props}
      />
    )
  }
)

Card.displayName = "Card"

export { Card }
