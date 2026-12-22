import type { Metadata, Viewport } from 'next'

import { Shell } from '@/components/ccs/Shell'
import { getSiteURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TAGLINE, SITE_TITLE } from '@/utilities/siteMetadata'

import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>
}

export const viewport: Viewport = { themeColor: '#00577b' }

export const metadata: Metadata = {
  metadataBase: new URL(getSiteURL()),
  // A prototype that carries a real institution's name: never index it.
  robots: { index: false, follow: false },
  openGraph: mergeOpenGraph(),
  title: SITE_TITLE,
  description: SITE_TAGLINE,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '96x96' },
    ],
  },
  twitter: { card: 'summary_large_image' },
}
