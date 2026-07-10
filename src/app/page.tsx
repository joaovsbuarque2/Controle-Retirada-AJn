"use client"

import { useState, useMemo, useCallback } from "react"
import { useOrders } from "@/hooks/use-lockers"
import { OrderCard } from "@/components/order-card"
import { OrderDetail } from "@/components/order-detail"
import { SearchBar } from "@/components/search-bar"
import { FilterBar } from "@/components/filter-bar"
import { ImportExcel } from "@/components/import-excel"
import { NewOrder } from "@/components/new-order"
import { EmptyState } from "@/components/ui/empty-state"
import { Button } from "@/components/ui/button"
import { Package, Plus, FileUp, Loader2, AlertTriangle } from "lucide-react"

export default function HomePage() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showImport, setShowImport] = useState(false)
  const [showNew, setShowNew] = useState(false)

  const { data: orders, isLoading, isError } = useOrders({
    query: search || undefined,
    status: status !== "all" ? status : undefined,
  })

  const counts = useMemo(() => {
    if (!orders) return {}
    const c: Record<string, number> = { all: orders.length }
    for (const o of orders) {
      c[o.status] = (c[o.status] || 0) + 1
    }
    return c
  }, [orders])

  const handleSearch = useCallback((q: string) => setSearch(q), [])

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-[36px] font-bold text-text-primary mb-2">
          Pedidos
        </h1>
        <p className="text-base text-text-secondary">
          Gerencie os pedidos de entrega de produtos
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="flex-1 w-full">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setShowImport(true)}>
            <FileUp className="h-5 w-5" />
            <span className="hidden sm:inline">Importar</span>
          </Button>
          <Button onClick={() => setShowNew(true)}>
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Novo Pedido</span>
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <FilterBar
          selected={status}
          onSelect={setStatus}
          counts={counts}
        />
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
      ) : !orders?.length ? (
        <EmptyState
          icon={<Package className="h-16 w-16" />}
          title={
            search || status !== "all"
              ? "Nenhum pedido encontrado"
              : "Nenhum pedido ainda"
          }
          description={
            search || status !== "all"
              ? "Tente ajustar os filtros de pesquisa"
              : "Importe uma planilha ou crie um novo pedido para começar"
          }
          action={
            !search && status === "all" ? (
              <div className="flex gap-3">
                <Button variant="secondary" onClick={() => setShowImport(true)}>
                  <FileUp className="h-5 w-5" />
                  Importar Excel
                </Button>
                <Button onClick={() => setShowNew(true)}>
                  <Plus className="h-5 w-5" />
                  Novo Pedido
                </Button>
              </div>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onClick={() => setSelectedId(order.id)}
            />
          ))}
        </div>
      )}

      <OrderDetail
        orderId={selectedId}
        onClose={() => setSelectedId(null)}
      />

      <ImportExcel open={showImport} onClose={() => setShowImport(false)} />

      <NewOrder open={showNew} onClose={() => setShowNew(false)} />
    </div>
  )
}
