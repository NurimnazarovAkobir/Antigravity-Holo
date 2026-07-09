import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LenisProvider } from '@/components/providers/LenisProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

import { LanguageProvider } from '@/contexts/LanguageContext'

export const metadata: Metadata = {
  title: 'Holo — Enter the Universe of Cinema',
  description: 'A world-class cinematic streaming experience. Explore thousands of movies, series, and exclusive content in an immersive digital universe.',
  keywords: ['streaming', 'movies', 'cinema', 'series', 'entertainment'],
  openGraph: {
    title: 'Holo — Enter the Universe of Cinema',
    description: 'Your gateway to infinite stories. Premium streaming redefined.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-void text-white antialiased">
        <LanguageProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </LanguageProvider>
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  )
}
