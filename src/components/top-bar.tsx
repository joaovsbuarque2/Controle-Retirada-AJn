"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { cn } from "@/lib/utils"
import { Package, Lock } from "lucide-react"

export function TopBar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-radius-lg bg-primary text-white">
              <Package className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-text-primary hidden sm:block">
              Controle de Entrega
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className={cn(
                "px-4 py-2 rounded-radius-lg text-sm font-medium transition-colors",
                pathname === "/"
                  ? "bg-primary-lighter text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
              )}
            >
              Pedidos
            </Link>
            <Link
              href="/armarios"
              className={cn(
                "px-4 py-2 rounded-radius-lg text-sm font-medium transition-colors",
                pathname === "/armarios"
                  ? "bg-primary-lighter text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
              )}
            >
              <span className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Armários
              </span>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
