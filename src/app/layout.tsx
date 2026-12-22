import type { Metadata } from 'next'
import { Bricolage_Grotesque } from 'next/font/google'
import React from 'react'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { SITE_URL } from '@/site/meta'
import '@/site/site-menu.css'
import './globals.css'

// latin-ext carries ă, ș and ț.
const font = Bricolage_Grotesque({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A redesign proposal under a real institution's name: keep it out of search results.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.png', type: 'image/png' }] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={font.variable}>
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
