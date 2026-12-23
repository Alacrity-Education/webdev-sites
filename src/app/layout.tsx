import type { Metadata, Viewport } from 'next'
import { Fira_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--font-sans', display: 'swap' })
// The slanted heavy letters of the logo.
const display = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: '800', style: 'italic', variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Transilvania Post: curier rapid în Transilvania', template: '%s | Transilvania Post' },
  description: 'Curierat rapid în 15 județe din Transilvania și din vest: livrare în 24 sau 48 de ore, tarife, urmărirea expediției, contact la Cluj-Napoca și Timișoara.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Transilvania Post',
    images: [{ url: '/brand/distribuire-2.png', width: 1200, height: 630, alt: 'Transilvania Post, curier rapid în Transilvania' }],
  },
}
export const viewport: Viewport = { themeColor: '#fdbe0f' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={`${sans.variable} ${display.variable}`}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
