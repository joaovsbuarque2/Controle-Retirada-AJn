"use client"

import { SlideOver } from "@/components/ui/slide-over"
import { StatusBadge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Timeline } from "@/components/timeline"
import { useOrderDetail } from "@/hooks/use-lockers"
import {
  updateOrderStatus,
  assignLocker,
} from "@/hooks/use-orders"
import { showToast } from "@/components/ui/toast"
import { STATUS_CONFIG } from "@/lib/types"
import type { OrderStatus } from "@/lib/types"
import { formatDate } from "@/lib/utils"
import {
  User,
  Hash,
  Package,
  Lock,
  Calendar,
  FileText,
  Loader2,
  CheckCircle,
  ArrowRight,
  Ban,
  PackageCheck,
} from "lucide-react"
import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"

interface OrderDetailProps {
  orderId: string | null
  onClose: () => void
}

export function OrderDetail({ orderId, onClose }: OrderDetailProps) {
  const { data: order, isLoading } = useOrderDetail(orderId)
  const [loading, setLoading] = useState(false)
  const [lockerInput, setLockerInput] = useState("")
  const queryClient = useQueryClient()

  if (!orderId) return null

  const handleAction = async (action: () => Promise<unknown>) => {
    setLoading(true)
    try {
      await action()
      queryClient.invalidateQueries({ queryKey: ["orders"] })
      queryClient.invalidateQueries({ queryKey: ["lockers"] })
      showToast("success", "Ação realizada com sucesso")
      onClose()
    } catch {
      showToast("error", "Erro ao realizar ação")
    } finally {
      setLoading(false)
    }
  }

  const handleReceive = () =>
    handleAction(() => updateOrderStatus(orderId, "recebido"))

  const handleStore = () =>
    handleAction(() =>
      assignLocker(orderId, Number(lockerInput))
    )

  const handleDeliver = () =>
    handleAction(() =>
      updateOrderStatus(orderId, "entregue", null, "Produto entregue ao colaborador")
    )

  const handleCancel = () =>
    handleAction(() =>
      updateOrderStatus(orderId, "cancelado", null, "Pedido cancelado")
    )

  const nextActions: Record<OrderStatus, { label: string; action: () => void }[]> = {
    solicitado: [{ label: "Receber", action: handleReceive }],
    recebido: [
      {
        label: "Guardar",
        action: handleStore,
      },
    ],
    disponivel: [{ label: "Entregar", action: handleDeliver }],
    entregue: [],
    cancelado: [],
  }

  return (
    <SlideOver open={!!orderId} onClose={onClose} title="Detalhe do Pedido">
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : !order ? null : (
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-lighter text-primary shrink-0">
              <User className="h-7 w-7" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-2xl font-bold text-text-primary truncate">
                {order.employee_name}
              </h3>
              <div className="flex items-center gap-2 text-base text-text-secondary mt-1">
                <Hash className="h-4 w-4" />
                <span>RE {order.re_number}</span>
              </div>
            </div>
            <StatusBadge
              status={order.status}
              label={STATUS_CONFIG[order.status].label}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-background rounded-radius-lg">
              <Package className="h-5 w-5 text-text-tertiary" />
              <div>
                <p className="text-sm text-text-tertiary">Pedido</p>
                <p className="text-base font-medium text-text-primary">
                  {order.order_number}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-background rounded-radius-lg">
              <Calendar className="h-5 w-5 text-text-tertiary" />
              <div>
                <p className="text-sm text-text-tertiary">Data do pedido</p>
                <p className="text-base font-medium text-text-primary">
                  {formatDate(order.order_date)}
                </p>
              </div>
            </div>

            {order.locker_number && (
              <div className="flex items-center gap-3 p-4 bg-primary-lighter rounded-radius-lg">
                <Lock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-primary/70">Armário</p>
                  <p className="text-3xl font-bold text-primary">
                    {order.locker_number}
                  </p>
                </div>
              </div>
            )}

            {order.notes && (
              <div className="flex items-start gap-3 p-4 bg-background rounded-radius-lg">
                <FileText className="h-5 w-5 text-text-tertiary mt-0.5" />
                <div>
                  <p className="text-sm text-text-tertiary">Observações</p>
                  <p className="text-base text-text-primary">{order.notes}</p>
                </div>
              </div>
            )}
          </div>

          {order.status === "recebido" && !order.locker_number && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-text-secondary">
                Número do armário
              </label>
              <input
                type="number"
                min={1}
                max={370}
                value={lockerInput}
                onChange={(e) => setLockerInput(e.target.value)}
                placeholder="Ex: 254"
                className="w-full h-14 bg-surface border border-border rounded-radius-lg px-4 text-2xl font-bold text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {nextActions[order.status]?.map((a) => (
              <Button
                key={a.label}
                onClick={a.action}
                disabled={
                  loading ||
                  (a.label === "Guardar" && !lockerInput) ||
                  (a.label === "Guardar" && (Number(lockerInput) < 1 || Number(lockerInput) > 370))
                }
                loading={loading}
                size="lg"
                variant={a.label === "Entregar" ? "primary" : "secondary"}
              >
                {a.label === "Receber" && <ArrowRight className="h-5 w-5" />}
                {a.label === "Guardar" && <PackageCheck className="h-5 w-5" />}
                {a.label === "Entregar" && <CheckCircle className="h-5 w-5" />}
                {a.label}
              </Button>
            ))}

            {["solicitado", "recebido", "disponivel"].includes(order.status) && (
              <Button
                onClick={handleCancel}
                disabled={loading}
                loading={loading}
                variant="danger"
                size="lg"
              >
                <Ban className="h-5 w-5" />
                Cancelar
              </Button>
            )}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              Histórico
            </h4>
            <Timeline events={order.events} />
          </div>
        </div>
      )}
    </SlideOver>
  )
}
