"use client"

import { cn } from "@/lib/utils"
import type { OrderStatus } from "@/lib/types"
import { STATUS_CONFIG } from "@/lib/types"

interface FilterBarProps {
  selected: string
  onSelect: (status: string) => void
  counts?: Record<string, number>
}

const filters: Array<{ value: string; label: string }> = [
  { value: "all", label: "Todos" },
  { value: "solicitado", label: "Solicitado" },
  { value: "recebido", label: "Recebido" },
  { value: "disponivel", label: "Disponível" },
  { value: "entregue", label: "Entregue" },
  { value: "cancelado", label: "Cancelado" },
]

export function FilterBar({ selected, onSelect, counts }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = selected === filter.value
        const count = counts?.[filter.value]
        const config =
          filter.value !== "all"
            ? STATUS_CONFIG[filter.value as OrderStatus]
            : null

        return (
          <button
            key={filter.value}
            onClick={() => onSelect(filter.value)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-radius-full text-sm font-medium transition-all duration-150",
              isActive
                ? filter.value === "all"
                  ? "bg-text-primary text-background"
                  : `${config?.bgColor} ${config?.color} ring-1 ring-current/20`
                : "bg-surface text-text-secondary border border-border hover:bg-surface-hover"
            )}
          >
            {config && (
              <span
                className={cn(
                  "w-2 h-2 rounded-full",
                  isActive ? "bg-current" : config.dotColor
                )}
              />
            )}
            {filter.label}
            {count !== undefined && (
              <span className="text-xs opacity-70">({count})</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
