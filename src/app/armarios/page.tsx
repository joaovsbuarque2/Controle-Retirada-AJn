"use client"

import { LockerGrid } from "@/components/locker-grid"
import { useOccupiedLockers } from "@/hooks/use-lockers"
import { TOTAL_LOCKERS } from "@/lib/types"
import { Lock, Unlock, Loader2, AlertTriangle } from "lucide-react"
import { EmptyState } from "@/components/ui/empty-state"

export default function ArmariosPage() {
  const { data: occupied, isLoading, isError } = useOccupiedLockers()

  const occupiedCount = occupied?.length || 0
  const freeCount = TOTAL_LOCKERS - occupiedCount

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-[36px] font-bold text-text-primary mb-2">
          Armários
        </h1>
        <p className="text-base text-text-secondary">
          Visualize a ocupação dos {TOTAL_LOCKERS} armários
        </p>
      </div>

      <div className="flex gap-6 mb-8">
        <div className="flex items-center gap-3 px-5 py-3 bg-surface rounded-radius-lg border border-border">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-status-disponivel-bg">
            <Unlock className="h-5 w-5 text-status-disponivel" />
          </div>
          <div>
            <p className="text-2xl font-bold text-text-primary">{freeCount}</p>
            <p className="text-sm text-text-secondary">Livres</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 py-3 bg-surface rounded-radius-lg border border-border">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-lighter">
            <Lock className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-text-primary">{occupiedCount}</p>
            <p className="text-sm text-text-secondary">Ocupados</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <EmptyState
          icon={<AlertTriangle className="h-16 w-16 text-status-solicitado" />}
          title="Erro ao conectar"
          description="Verifique se as credenciais do Supabase estão configuradas em .env.local"
        />
      ) : (
        <LockerGrid />
      )}
    </div>
  )
}
