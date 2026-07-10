"use client"

import { LockerCell } from "@/components/locker-cell"
import { Card } from "@/components/ui/card"
import { useOccupiedLockers } from "@/hooks/use-lockers"
import { TOTAL_LOCKERS } from "@/lib/types"
import { Lock, Unlock } from "lucide-react"
import { useState } from "react"
import { SlideOver } from "@/components/ui/slide-over"
import { formatDate } from "@/lib/utils"

export function LockerGrid() {
  const { data: occupied } = useOccupiedLockers()
  const [selectedLocker, setSelectedLocker] = useState<number | null>(null)

  const occupiedMap = new Map(
    (occupied || []).map((o) => [o.locker_number, o.orders])
  )

  const selectedOrders = selectedLocker
    ? occupiedMap.get(selectedLocker) || []
    : []

  const allLockers = Array.from({ length: TOTAL_LOCKERS }, (_, i) => i + 1)

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
        {allLockers.map((num) => (
          <LockerCell
            key={num}
            number={num}
            orders={occupiedMap.get(num) || []}
            onClick={() => setSelectedLocker(num)}
          />
        ))}
      </div>

      <SlideOver
        open={selectedLocker !== null}
        onClose={() => setSelectedLocker(null)}
        title={`Armário ${selectedLocker}`}
      >
        {selectedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Unlock className="h-12 w-12 text-text-tertiary mb-4" />
            <p className="text-lg font-medium text-text-secondary">
              Armário livre
            </p>
            <p className="text-sm text-text-tertiary mt-1">
              Nenhum pedido armazenado
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Lock className="h-4 w-4" />
              <span>
                {selectedOrders.length}{" "}
                {selectedOrders.length === 1 ? "pedido" : "pedidos"}
              </span>
            </div>
            {selectedOrders.map((order) => (
              <Card key={order.id} className="p-4">
                <p className="text-lg font-semibold text-text-primary">
                  {order.employee_name}
                </p>
                <p className="text-sm text-text-secondary">RE {order.re_number}</p>
                <p className="text-sm text-text-tertiary mt-2">
                  Pedido {order.order_number}
                </p>
                <p className="text-xs text-text-tertiary">
                  {formatDate(order.order_date)}
                </p>
              </Card>
            ))}
          </div>
        )}
      </SlideOver>
    </>
  )
}
