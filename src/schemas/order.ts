import { z } from "zod"

export const orderSchema = z.object({
  employee_name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(200),
  re_number: z
    .string()
    .min(1, "RE é obrigatório")
    .max(20),
  order_number: z
    .string()
    .min(1, "Número do pedido é obrigatório")
    .max(50),
  order_date: z.string().min(1, "Data é obrigatória"),
  notes: z.string().max(500).optional().nullable(),
})

export const lockerSchema = z.object({
  order_id: z.string().uuid(),
  locker_number: z
    .number()
    .int()
    .min(1, "Armário deve ser maior que 0")
    .max(370, "Armário deve ser menor que 371"),
})

export const searchSchema = z.object({
  query: z.string().max(200).optional(),
  status: z
    .enum(["all", "solicitado", "recebido", "disponivel", "entregue", "cancelado"])
    .optional(),
})

export type OrderFormData = z.infer<typeof orderSchema>
export type LockerFormData = z.infer<typeof lockerSchema>
export type SearchParams = z.infer<typeof searchSchema>
