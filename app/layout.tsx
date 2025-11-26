import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Archetype Wars - Mecha vs Dragon',
  description: 'Epic tactical battle: Cyberpunk Mecha vs Fantasy Dragon',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
