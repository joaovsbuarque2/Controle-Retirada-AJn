import { cn } from "@/lib/utils"
import type { OrderStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: OrderStatus
  label: string
  className?: string
}

const statusStyles: Record<OrderStatus, string> = {
  solicitado: "bg-status-solicitado-bg text-status-solicitado",
  recebido: "bg-status-recebido-bg text-status-recebido",
  disponivel: "bg-status-disponivel-bg text-status-disponivel",
  entregue: "bg-status-entregue-bg text-status-entregue",
  cancelado: "bg-status-cancelado-bg text-status-cancelado",
}

const dotStyles: Record<OrderStatus, string> = {
  solicitado: "bg-status-solicitado",
  recebido: "bg-status-recebido",
  disponivel: "bg-status-disponivel",
  entregue: "bg-status-entregue",
  cancelado: "bg-status-cancelado",
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-radius-full text-sm font-semibold",
        statusStyles[status],
        className
      )}
    >
      <span className={cn("w-2 h-2 rounded-full", dotStyles[status])} />
      {label}
    </span>
  )
}
