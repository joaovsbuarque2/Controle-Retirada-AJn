"use client"

import { supabase } from "@/lib/supabase/client"
import type { Order, OrderEvent, OrderStatus, EventType } from "@/lib/types"

export async function fetchOrders(params?: {
  query?: string
  status?: string
}): Promise<Order[]> {
  let query = supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })

  if (params?.query) {
    const q = params.query
    query = query.or(
      `employee_name.ilike.%${q}%,re_number.ilike.%${q}%,order_number.ilike.%${q}%,locker_number.eq.${isNaN(Number(q)) ? -1 : q}`
    )
  }

  if (params?.status && params.status !== "all") {
    query = query.eq("status", params.status as OrderStatus)
  }

  const { data, error } = await query
  if (error) throw error
  return (data as Order[]) || []
}

export async function fetchOrderWithEvents(id: string): Promise<Order & { events: OrderEvent[] }> {
  const [orderResult, eventsResult] = await Promise.all([
    supabase.from("orders").select("*").eq("id", id).single(),
    supabase
      .from("order_events")
      .select("*")
      .eq("order_id", id)
      .order("event_timestamp", { ascending: false }),
  ])

  if (orderResult.error) throw orderResult.error
  if (eventsResult.error) throw eventsResult.error

  return {
    ...(orderResult.data as Order),
    events: (eventsResult.data as OrderEvent[]) || [],
  }
}

export async function createOrder(order: {
  employee_name: string
  re_number: string
  order_number: string
  order_date: string
  notes?: string | null
}): Promise<Order> {
  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select()
    .single()

  if (error) throw error
  return data as Order
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
  lockerNumber?: number | null,
  observation?: string
): Promise<Order> {
  const update: Record<string, unknown> = { status }
  if (lockerNumber !== undefined) update.locker_number = lockerNumber

  const { data, error } = await supabase
    .from("orders")
    .update(update)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error

  const eventTypes: Record<OrderStatus, EventType> = {
    solicitado: "created",
    recebido: "received",
    disponivel: "available",
    entregue: "delivered",
    cancelado: "cancelled",
  }

  await supabase.from("order_events").insert({
    order_id: id,
    event_type: eventTypes[status],
    observation: observation || null,
  })

  return data as Order
}

export async function assignLocker(
  id: string,
  lockerNumber: number
): Promise<Order> {
  const { data, error } = await supabase
    .from("orders")
    .update({ locker_number: lockerNumber, status: "disponivel" })
    .eq("id", id)
    .select()
    .single()

  if (error) throw error

  await supabase.from("order_events").insert({
    order_id: id,
    event_type: "stored",
    observation: `Armário ${lockerNumber} atribuído`,
  })

  await supabase.from("order_events").insert({
    order_id: id,
    event_type: "available",
    observation: "Disponível para retirada",
  })

  return data as Order
}

export async function importOrders(
  orders: Array<{
    employee_name: string
    re_number: string
    order_number: string
    order_date: string
  }>
): Promise<{ created: number; updated: number }> {
  let created = 0
  let updated = 0

  for (const order of orders) {
    const { data: existing } = await supabase
      .from("orders")
      .select("id")
      .eq("order_number", order.order_number)
      .single()

    if (existing) {
      await supabase
        .from("orders")
        .update({
          employee_name: order.employee_name,
          re_number: order.re_number,
          order_date: order.order_date,
        })
        .eq("id", (existing as { id: string }).id)

      await supabase.from("order_events").insert({
        order_id: (existing as { id: string }).id,
        event_type: "imported",
        observation: "Atualizado via importação Excel",
      })
      updated++
    } else {
      const { data: newOrder } = await supabase
        .from("orders")
        .insert(order)
        .select()
        .single()

      if (newOrder) {
        await supabase.from("order_events").insert({
          order_id: (newOrder as { id: string }).id,
          event_type: "imported",
          observation: "Importado via Excel",
        })
      }
      created++
    }
  }

  return { created, updated }
}

export async function fetchOccupiedLockers(): Promise<
  Array<{ locker_number: number; orders: Order[] }>
> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .not("locker_number", "is", null)
    .in("status", ["disponivel", "recebido"])

  if (error) throw error

  const grouped = new Map<number, Order[]>()
  for (const order of (data as Order[]) || []) {
    if (order.locker_number) {
      const existing = grouped.get(order.locker_number) || []
      existing.push(order)
      grouped.set(order.locker_number, existing)
    }
  }

  return Array.from(grouped.entries()).map(([locker_number, orders]) => ({
    locker_number,
    orders,
  }))
}
