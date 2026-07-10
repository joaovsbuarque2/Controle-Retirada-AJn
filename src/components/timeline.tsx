"use client"

import { EVENT_TYPE_LABELS, type OrderEvent } from "@/lib/types"
import { formatDateTime } from "@/lib/utils"
import {
  Plus,
  FileUp,
  ArrowRight,
  PackageCheck,
  CheckCircle,
  Ban,
} from "lucide-react"

const eventIcons: Record<OrderEvent["event_type"], React.ReactNode> = {
  created: <Plus className="h-4 w-4" />,
  imported: <FileUp className="h-4 w-4" />,
  received: <ArrowRight className="h-4 w-4" />,
  stored: <PackageCheck className="h-4 w-4" />,
  available: <CheckCircle className="h-4 w-4" />,
  delivered: <CheckCircle className="h-4 w-4" />,
  cancelled: <Ban className="h-4 w-4" />,
}

const eventColors: Record<OrderEvent["event_type"], string> = {
  created: "bg-text-tertiary text-white",
  imported: "bg-status-recebido text-white",
  received: "bg-status-recebido text-white",
  stored: "bg-status-solicitado text-white",
  available: "bg-status-disponivel text-white",
  delivered: "bg-status-disponivel text-white",
  cancelled: "bg-status-cancelado text-white",
}

interface TimelineProps {
  events: OrderEvent[]
}

export function Timeline({ events }: TimelineProps) {
  if (!events.length) return null

  return (
    <div className="space-y-0">
      {events.map((event, i) => (
        <div key={event.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full ${eventColors[event.event_type]}`}
            >
              {eventIcons[event.event_type]}
            </div>
            {i < events.length - 1 && (
              <div className="w-px h-full min-h-[24px] bg-border" />
            )}
          </div>
          <div className="pb-6">
            <p className="text-base font-medium text-text-primary">
              {EVENT_TYPE_LABELS[event.event_type]}
            </p>
            {event.observation && (
              <p className="text-sm text-text-secondary mt-0.5">
                {event.observation}
              </p>
            )}
            <p className="text-xs text-text-tertiary mt-1">
              {formatDateTime(event.event_timestamp)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
