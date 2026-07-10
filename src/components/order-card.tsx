"use client"

import { Card } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import type { Order } from "@/lib/types"
import { STATUS_CONFIG } from "@/lib/types"
import { User, Hash, Package, Lock, Clock, ChevronRight } from "lucide-react"

interface OrderCardProps {
  order: Order
  onClick: () => void
}

export function OrderCard({ order, onClick }: OrderCardProps) {
  const config = STATUS_CONFIG[order.status]

  return (
    <Card hover onClick={onClick} className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-lighter text-primary">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-text-primary truncate">
                {order.employee_name}
              </h3>
              <div className="flex items-center gap-2 text-base text-text-secondary">
                <Hash className="h-4 w-4" />
                <span>RE {order.re_number}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4">
            <div className="flex items-center gap-2 text-base text-text-secondary">
              <Package className="h-4 w-4 text-text-tertiary" />
              <span>Pedido {order.order_number}</span>
            </div>

            {order.locker_number && (
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                <span className="text-lg font-bold text-primary">
                  {order.locker_number}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-text-tertiary">
              <Clock className="h-3.5 w-3.5" />
              <span>{formatDate(order.order_date)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 shrink-0">
          <StatusBadge status={order.status} label={config.label} />
          <ChevronRight className="h-5 w-5 text-text-tertiary mt-2" />
        </div>
      </div>
    </Card>
  )
}
