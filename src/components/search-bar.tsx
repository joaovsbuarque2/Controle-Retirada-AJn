"use client"

import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useCallback, useState } from "react"

interface SearchBarProps {
  onSearch: (query: string) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState("")

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = e.target.value
      setValue(v)
      onSearch(v)
    },
    [onSearch]
  )

  return (
    <Input
      icon={<Search className="h-5 w-5" />}
      placeholder="Pesquisar por nome, RE ou armário..."
      value={value}
      onChange={handleChange}
      className="text-lg h-14"
    />
  )
}
