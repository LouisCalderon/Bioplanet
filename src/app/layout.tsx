import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/components/QueryProvider'
import { ThemeScript } from '@/components/ThemeScript'
import { CartProvider } from '@/contexts/CartContext'
import { SpeedInsights } from '@vercel/speed-insights/next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CREaciones Bioplanet',
  description: 'Moda sostenible y creativa para el futuro',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeScript />
        <QueryProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </QueryProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}
