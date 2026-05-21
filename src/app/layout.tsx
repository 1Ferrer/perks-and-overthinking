import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Perks & Overthinking',
  description: 'A mix of academic projects, technical work, and philosophical reflections.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
