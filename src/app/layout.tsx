import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { ToastContainer } from "@/components/ui/toast"
import { TopBar } from "@/components/top-bar"

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Controle de Entrega",
  description: "Sistema de Controle de Entrega de Produtos - Ajinomoto",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <Providers>
          <TopBar />
          <main className="flex-1">{children}</main>
          <ToastContainer />
        </Providers>
      </body>
    </html>
  )
}
