"use client"

import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createOrder } from "@/hooks/use-orders"
import { showToast } from "@/components/ui/toast"
import { orderSchema, type OrderFormData } from "@/schemas/order"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { User, Hash, Package, Calendar, FileText, Plus } from "lucide-react"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

interface NewOrderProps {
  open: boolean
  onClose: () => void
}

export function NewOrder({ open, onClose }: NewOrderProps) {
  const [loading, setLoading] = useState(false)
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      order_date: new Date().toISOString().split("T")[0],
    },
  })

  const onSubmit = async (data: OrderFormData) => {
    setLoading(true)
    try {
      await createOrder(data)
      queryClient.invalidateQueries({ queryKey: ["orders"] })
      showToast("success", "Pedido criado com sucesso")
      reset()
      onClose()
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message.includes("duplicate")
          ? "Número do pedido já existe"
          : "Erro ao criar pedido"
      showToast("error", message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Novo Pedido">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Nome do colaborador
          </label>
          <Input
            icon={<User className="h-5 w-5" />}
            placeholder="Nome completo"
            {...register("employee_name")}
          />
          {errors.employee_name && (
            <p className="text-sm text-status-cancelado mt-1">
              {errors.employee_name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              RE
            </label>
            <Input
              icon={<Hash className="h-5 w-5" />}
              placeholder="Número do RE"
              {...register("re_number")}
            />
            {errors.re_number && (
              <p className="text-sm text-status-cancelado mt-1">
                {errors.re_number.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Pedido
            </label>
            <Input
              icon={<Package className="h-5 w-5" />}
              placeholder="Número do pedido"
              {...register("order_number")}
            />
            {errors.order_number && (
              <p className="text-sm text-status-cancelado mt-1">
                {errors.order_number.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Data
          </label>
          <Input
            type="date"
            icon={<Calendar className="h-5 w-5" />}
            {...register("order_date")}
          />
          {errors.order_date && (
            <p className="text-sm text-status-cancelado mt-1">
              {errors.order_date.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Observações (opcional)
          </label>
          <Input
            icon={<FileText className="h-5 w-5" />}
            placeholder="Anotações adicionais"
            {...register("notes")}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={loading}>
            <Plus className="h-5 w-5" />
            Criar Pedido
          </Button>
        </div>
      </form>
    </Modal>
  )
}
