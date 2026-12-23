import type { Metadata, Viewport } from 'next'
import { Sofia_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Apazol Trans Ploiești: transport, excavații, intervenții la conducte', template: '%s | Apazol Trans' },
  description: 'Apazol Trans, Ploiești: transport rutier de mărfuri și agregate, excavații și săpături, intervenții la conducte de apă și petroliere. Telefon 0244 563 234.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: {
    locale: 'ro_RO', type: 'website', siteName: 'Apazol Trans',
    images: [{ url: '/brand/apazol-trans.png', width: 1200, height: 630, alt: 'Desen: o autobasculantă pe drum și un excavator care sapă până la o conductă' }],
  },
}
export const viewport: Viewport = { themeColor: '#006da3' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
