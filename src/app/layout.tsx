import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Schibsted_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Nordik Group Slatina: casă de expediții și comisionar în vamă', template: '%s | Nordik Group' },
  description: 'Nordik Group, Slatina: formalități vamale, transport intern și internațional de mărfuri, declarații Intrastat și curierat rapid în județul Olt.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Nordik Group',
    images: [{ url: '/brand/nordik-group.png', width: 1200, height: 630, alt: 'Sigla Nordik Group' }],
  },
}
export const viewport: Viewport = { themeColor: '#1d2b8c' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
