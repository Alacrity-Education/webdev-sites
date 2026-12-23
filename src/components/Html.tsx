import type { Metadata, Viewport } from 'next'
import { Kumbh_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import type { Lang } from '@/site/pages'

import { Shell } from './Shell'

/** Round letters, like the two O's of the logo. */
const sans = Kumbh_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const layoutMeta = (l: Lang): Metadata => ({
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Orion Logistics', template: '%s | Orion Logistics' },
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { type: 'website', locale: l === 'ro' ? 'ro_RO' : 'en_GB', siteName: 'Orion Logistics', images: [{ url: '/brand/share.png', width: 1200, height: 630, alt: 'Orion Logistics' }] },
})
export const viewport: Viewport = { themeColor: '#303345' }

export const Html = ({ l, children }: { l: Lang; children: ReactNode }) => (
  <html lang={l} className={sans.variable}>
    <body><Shell l={l}>{children}</Shell></body>
  </html>
)
