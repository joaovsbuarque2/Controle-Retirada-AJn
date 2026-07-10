"use client"

import { X } from "lucide-react"
import { useEffect, useCallback, type ReactNode } from "react"

interface SlideOverProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function SlideOver({ open, onClose, title, children }: SlideOverProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [open, handleEscape])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/20 dark:bg-black/40 animate-fade-in"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-surface shadow-lg animate-slide-in-right">
        <div className="flex items-center justify-between h-16 px-6 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-radius-md text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-4rem)] p-6 scrollbar-thin">
          {children}
        </div>
      </div>
    </div>
  )
}
