import React from 'react'
import { fonts } from '../fonts'
import { Footer } from '@/site/Footer'
import { Header } from '@/site/Header'
import { baseMeta } from '@/site/meta'
import '@/site/site-menu.css'
import '../globals.css'

export const metadata = baseMeta

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={fonts}>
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
