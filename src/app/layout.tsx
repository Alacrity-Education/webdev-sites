import type { Metadata, Viewport } from 'next'
import { Rubik } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Viltrans: excursii, microbuze și curse regulate, Râmnicu Vâlcea', template: '%s | Viltrans' },
  description: 'Excursii pe Transalpina și Transfăgărășan, microbuze de 20 de locuri de închiriat și curse regulate din Râmnicu Vâlcea spre comuna Stoilești.',
  openGraph: { siteName: 'Viltrans', locale: 'ro_RO', type: 'website', images: [{ url: '/images/og-viltrans.jpg', width: 1200, height: 630 }] },
  icons: { icon: '/brand/favicon.svg' },
}
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
