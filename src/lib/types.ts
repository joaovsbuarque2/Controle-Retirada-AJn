export type OrderStatus =
  | "solicitado"
  | "recebido"
  | "disponivel"
  | "entregue"
  | "cancelado"

export type EventType =
  | "created"
  | "imported"
  | "received"
  | "stored"
  | "available"
  | "delivered"
  | "cancelled"

export interface Order {
  id: string
  employee_name: string
  re_number: string
  order_number: string
  order_date: string
  status: OrderStatus
  locker_number: number | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface OrderEvent {
  id: string
  order_id: string
  event_type: EventType
  event_timestamp: string
  observation: string | null
  created_by: string
}

export interface OrderWithEvents extends Order {
  events: OrderEvent[]
}

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: Order
        Insert: Omit<Order, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Order, "id" | "created_at" | "updated_at">>
      }
      order_events: {
        Row: OrderEvent
        Insert: Omit<OrderEvent, "id" | "event_timestamp">
        Update: Partial<Omit<OrderEvent, "id" | "event_timestamp">>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      order_status: OrderStatus
      event_type: EventType
    }
    CompositeTypes: Record<string, never>
  }
}

export const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string; dotColor: string }
> = {
  solicitado: {
    label: "Solicitado",
    color: "text-status-solicitado",
    bgColor: "bg-status-solicitado-bg",
    dotColor: "bg-status-solicitado",
  },
  recebido: {
    label: "Recebido",
    color: "text-status-recebido",
    bgColor: "bg-status-recebido-bg",
    dotColor: "bg-status-recebido",
  },
  disponivel: {
    label: "Disponível",
    color: "text-status-disponivel",
    bgColor: "bg-status-disponivel-bg",
    dotColor: "bg-status-disponivel",
  },
  entregue: {
    label: "Entregue",
    color: "text-status-entregue",
    bgColor: "bg-status-entregue-bg",
    dotColor: "bg-status-entregue",
  },
  cancelado: {
    label: "Cancelado",
    color: "text-status-cancelado",
    bgColor: "bg-status-cancelado-bg",
    dotColor: "bg-status-cancelado",
  },
}

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  created: "Pedido criado",
  imported: "Importado via Excel",
  received: "Recebido",
  stored: "Guardado no armário",
  available: "Disponível para retirada",
  delivered: "Entregue",
  cancelled: "Cancelado",
}

export const TOTAL_LOCKERS = 370
