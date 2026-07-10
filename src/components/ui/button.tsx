"use client"

import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"
import { forwardRef, type ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger"
  size?: "sm" | "md" | "lg"
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          "active:scale-[0.98]",
          {
            "bg-primary text-white hover:bg-primary-hover shadow-sm": variant === "primary",
            "bg-surface text-text-primary border border-border hover:bg-surface-hover shadow-xs": variant === "secondary",
            "text-text-secondary hover:text-text-primary hover:bg-surface-hover": variant === "ghost",
            "bg-status-cancelado text-white hover:bg-red-700 shadow-sm": variant === "danger",
          },
          {
            "h-9 px-4 text-sm rounded-radius-md": size === "sm",
            "h-12 px-6 text-base rounded-radius-lg": size === "md",
            "h-14 px-8 text-lg rounded-radius-lg": size === "lg",
          },
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"

export { Button }
export type { ButtonProps }
