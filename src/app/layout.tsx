import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import type { ReactNode } from 'react'

import { photos } from '@content/photos'
import { Shell } from '@/components/Shell'

import './site-menu.css'
import './globals.css'

// The width axis draws the wide lettering of the company's name.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Ali Trans Com Călărași: autobuze, autocare, taxi, ITP', template: '%s | Ali Trans Com Călărași' },
  description: 'Ali Trans Com, Călărași: orarul autobuzelor, dispecerat taxi, închirieri de autocare, stație ITP și transport de mărfuri.',
  icons: { icon: '/brand/favicon.svg' },
  openGraph: { locale: 'ro_RO', type: 'website', siteName: 'Ali Trans Com', images: [{ url: photos.coach.url, width: photos.coach.width, height: photos.coach.height, alt: photos.coach.alt }] },
}
export const viewport: Viewport = { themeColor: '#b3120c' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ro" className={sans.variable}>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
