"use client"

import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { importOrders } from "@/hooks/use-orders"
import { showToast } from "@/components/ui/toast"
import { Upload, FileSpreadsheet, CheckCircle, AlertTriangle, Loader2 } from "lucide-react"
import { useState, useRef } from "react"
import { useQueryClient } from "@tanstack/react-query"
import * as XLSX from "xlsx"

interface ImportExcelProps {
  open: boolean
  onClose: () => void
}

interface ParsedRow {
  employee_name: string
  re_number: string
  order_number: string
  order_date: string
}

export function ImportExcel({ open, onClose }: ImportExcelProps) {
  const [file, setFile] = useState<File | null>(null)
  const [parsed, setParsed] = useState<ParsedRow[]>([])
  const [loading, setLoading] = useState(false)
  const [importing, setImporting] = useState(false)
  const [result, setResult] = useState<{ created: number; updated: number } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const queryClient = useQueryClient()

  const handleFile = async (f: File) => {
    setFile(f)
    setLoading(true)
    setResult(null)

    try {
      const data = await f.arrayBuffer()
      const workbook = XLSX.read(data)
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet)

      const mapped: ParsedRow[] = rows
        .map((row) => {
          const nameKey = Object.keys(row).find((k) =>
            /colaborador|funcionario|nome|employee/i.test(k)
          )
          const reKey = Object.keys(row).find((k) => /^re$/i.test(k))
          const orderKey = Object.keys(row).find((k) =>
            /pedido|order|numero/i.test(k)
          )
          const dateKey = Object.keys(row).find((k) =>
            /data|date/i.test(k)
          )

          return {
            employee_name: String(row[nameKey || ""] || "").trim(),
            re_number: String(row[reKey || ""] || "").trim(),
            order_number: String(row[orderKey || ""] || "").trim(),
            order_date: dateKey
              ? String(row[dateKey] || "").trim()
              : new Date().toISOString().split("T")[0],
          }
        })
        .filter(
          (r) => r.employee_name && r.re_number && r.order_number
        )

      setParsed(mapped)
    } catch {
      showToast("error", "Erro ao ler o arquivo Excel")
    } finally {
      setLoading(false)
    }
  }

  const handleImport = async () => {
    setImporting(true)
    try {
      const res = await importOrders(parsed)
      setResult(res)
      queryClient.invalidateQueries({ queryKey: ["orders"] })
      showToast(
        "success",
        `${res.created} pedidos criados, ${res.updated} atualizados`
      )
    } catch {
      showToast("error", "Erro ao importar pedidos")
    } finally {
      setImporting(false)
    }
  }

  const handleClose = () => {
    setFile(null)
    setParsed([])
    setResult(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Importar Excel" maxWidth="max-w-3xl">
      {!file ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-border rounded-radius-xl cursor-pointer hover:border-primary/50 hover:bg-primary-lighter/30 transition-all duration-150"
        >
          <Upload className="h-12 w-12 text-text-tertiary mb-4" />
          <p className="text-lg font-medium text-text-primary mb-1">
            Selecione um arquivo Excel
          </p>
          <p className="text-sm text-text-secondary">
            Arraste e solte ou clique para selecionar
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
        </div>
      ) : loading ? (
        <div className="flex flex-col items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-base text-text-secondary">Processando arquivo...</p>
        </div>
      ) : result ? (
        <div className="flex flex-col items-center py-16">
          <CheckCircle className="h-16 w-16 text-status-disponivel mb-4" />
          <p className="text-xl font-semibold text-text-primary mb-2">
            Importação concluída
          </p>
          <p className="text-base text-text-secondary">
            {result.created} criados · {result.updated} atualizados
          </p>
          <Button onClick={handleClose} className="mt-6" variant="secondary">
            Fechar
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-background rounded-radius-lg">
            <FileSpreadsheet className="h-5 w-5 text-status-disponivel" />
            <span className="text-sm text-text-secondary">
              {file.name} · {parsed.length} pedidos encontrados
            </span>
          </div>

          {parsed.length === 0 ? (
            <div className="flex items-center gap-3 p-4 bg-status-solicitado-bg rounded-radius-lg">
              <AlertTriangle className="h-5 w-5 text-status-solicitado" />
              <p className="text-sm text-text-secondary">
                Nenhum pedido válido encontrado. Verifique as colunas: Nome,
                RE, Pedido, Data.
              </p>
            </div>
          ) : (
            <>
              <div className="max-h-64 overflow-y-auto scrollbar-thin border border-border rounded-radius-lg">
                <table className="w-full text-sm">
                  <thead className="bg-background sticky top-0">
                    <tr>
                      <th className="text-left px-4 py-3 font-medium text-text-secondary">
                        Nome
                      </th>
                      <th className="text-left px-4 py-3 font-medium text-text-secondary">
                        RE
                      </th>
                      <th className="text-left px-4 py-3 font-medium text-text-secondary">
                        Pedido
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.slice(0, 50).map((row, i) => (
                      <tr key={i} className="border-t border-border">
                        <td className="px-4 py-2.5 text-text-primary">
                          {row.employee_name}
                        </td>
                        <td className="px-4 py-2.5 text-text-secondary">
                          {row.re_number}
                        </td>
                        <td className="px-4 py-2.5 text-text-secondary">
                          {row.order_number}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {parsed.length > 50 && (
                  <p className="text-center text-xs text-text-tertiary py-2">
                    ...e mais {parsed.length - 50} pedidos
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button variant="secondary" onClick={handleClose}>
                  Cancelar
                </Button>
                <Button
                  onClick={handleImport}
                  loading={importing}
                  disabled={parsed.length === 0}
                >
                  Importar {parsed.length} pedidos
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </Modal>
  )
}
