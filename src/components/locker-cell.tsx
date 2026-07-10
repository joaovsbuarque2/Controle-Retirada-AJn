"use client"

import { cn } from "@/lib/utils"
import type { Order } from "@/lib/types"

interface LockerCellProps {
  number: number
  orders: Order[]
  onClick: () => void
}

export function LockerCell({ number, orders, onClick }: LockerCellProps) {
  const isOccupied = orders.length > 0

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-radius-lg border transition-all duration-150 aspect-square",
        "hover:scale-105 hover:shadow-md",
        isOccupied
          ? "bg-primary-lighter border-primary/30 text-primary"
          : "bg-surface border-border text-text-tertiary hover:border-primary/30 hover:bg-primary-lighter/50"
      )}
    >
      <span className="text-lg font-bold">{number}</span>
      {isOccupied && (
        <span className="text-xs font-medium mt-0.5">
          {orders.length} {orders.length === 1 ? "pedido" : "pedidos"}
        </span>
      )}
    </button>
  )
}
