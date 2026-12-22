import React from 'react'
import { Footer } from '@/site/components/Footer'
import { Header } from '@/site/components/Header'
import { font } from '@/site/font'
import { base } from '@/site/meta'
import '@/site/site.css'

export const metadata = base

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={font.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header lang="ro" />
        <main id="continut">{children}</main>
        <Footer lang="ro" />
      </body>
    </html>
  )
}
