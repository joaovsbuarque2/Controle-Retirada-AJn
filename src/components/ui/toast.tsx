"use client"

import { cn } from "@/lib/utils"
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react"
import { useEffect, useState } from "react"

export type ToastType = "success" | "error" | "warning" | "info"

interface Toast {
  id: string
  type: ToastType
  message: string
}

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-status-disponivel" />,
  error: <XCircle className="h-5 w-5 text-status-cancelado" />,
  warning: <AlertTriangle className="h-5 w-5 text-status-solicitado" />,
  info: <Info className="h-5 w-5 text-status-recebido" />,
}

let toastListeners: ((toast: Toast) => void)[] = []

export function showToast(type: ToastType, message: string) {
  const toast: Toast = {
    id: Math.random().toString(36).slice(2),
    type,
    message,
  }
  toastListeners.forEach((listener) => listener(toast))
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const listener = (toast: Toast) => {
      setToasts((prev) => [...prev, toast])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id))
      }, 3000)
    }
    toastListeners.push(listener)
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener)
    }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "flex items-center gap-3 px-5 py-3.5 bg-surface border border-border rounded-radius-lg shadow-md",
            "animate-slide-in-right min-w-[300px]"
          )}
        >
          {icons[toast.type]}
          <span className="text-sm font-medium text-text-primary flex-1">
            {toast.message}
          </span>
          <button
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            className="p-1 rounded-radius-sm text-text-tertiary hover:text-text-secondary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
