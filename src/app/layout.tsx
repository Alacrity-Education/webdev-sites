import type { Metadata, Viewport } from 'next'
import { Libre_Franklin } from 'next/font/google'
import type { ReactNode } from 'react'

import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

// A Franklin Gothic, like the lettering of the logo.
const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Trans Expres Prompt: transport rutier intern de mărfuri', template: '%s | Trans Expres Prompt' },
  description: 'Transport rutier intern de mărfuri, în București și în toată țara: încărcări complete sau grupaj, cu dube, mașini cu prelată și frigorifice.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', siteName: 'Trans Expres Prompt', images: [{ url: '/brand/share.png', width: 1200, height: 630, alt: 'Trans Expres Prompt, transport rutier de mărfuri' }] },
}
export const viewport: Viewport = { themeColor: '#3f3f40' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
