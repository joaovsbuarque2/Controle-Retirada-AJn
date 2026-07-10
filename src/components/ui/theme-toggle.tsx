"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function getInitialDark(): boolean {
  if (typeof window === "undefined") return false
  const saved = localStorage.getItem("theme")
  if (saved === "dark") return true
  if (saved === "light") return false
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

export function ThemeToggle() {
  const [dark, setDark] = useState(getInitialDark)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      document.documentElement.classList.toggle("dark", dark)
    }
  }, [dark])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
  }

  return (
    <button
      onClick={toggle}
      className="p-2.5 rounded-radius-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all duration-150"
      title={dark ? "Modo claro" : "Modo escuro"}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
