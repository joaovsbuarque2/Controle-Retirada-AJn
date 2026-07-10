"use client"

import { useQuery } from "@tanstack/react-query"
import { fetchOrders, fetchOrderWithEvents, fetchOccupiedLockers } from "./use-orders"

export function useOrders(params?: { query?: string; status?: string }) {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => fetchOrders(params),
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export function useOrderDetail(id: string | null) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => fetchOrderWithEvents(id!),
    enabled: !!id,
    retry: false,
  })
}

export function useOccupiedLockers() {
  return useQuery({
    queryKey: ["lockers"],
    queryFn: fetchOccupiedLockers,
    refetchInterval: 30_000,
    retry: false,
  })
}
