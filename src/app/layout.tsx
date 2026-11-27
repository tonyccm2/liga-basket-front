import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Basket Perú', template: '%s · Basket Perú' },
  description: 'Estadísticas, calendario, equipos, jugadores y noticias de las ligas de básquet del Perú.',
  icons: { icon: '/basketball.png' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="pb-12">{children}</main>
        <footer className="py-6 text-center text-sm text-white/70">Basket Perú · {new Date().getFullYear()}</footer>
      </body>
    </html>
  )
}
