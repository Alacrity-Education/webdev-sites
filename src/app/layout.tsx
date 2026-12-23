import type { Metadata, Viewport } from 'next'
import { Source_Sans_3 } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Amex Logistic: transport de marfă și depozitare, Bragadiru', template: '%s | Amex Logistic' },
  description: 'Transport rutier, maritim și aerian de marfă și soluții de depozitare. Amex Logistic, Bragadiru, Ilfov. Telefon 0757 063 406.',
  icons: { icon: '/brand/favicon.svg', apple: '/brand/apple-touch-icon.png' },
  openGraph: { type: 'website', locale: 'ro_RO', siteName: 'Amex Logistic', images: [{ url: '/brand/distribuire.png', width: 1200, height: 630, alt: 'Amex Logistic' }] },
}
export const viewport: Viewport = { themeColor: '#1f2225' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
