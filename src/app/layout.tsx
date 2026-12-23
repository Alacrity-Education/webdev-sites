import type { Metadata } from 'next'
import React from 'react'
import { sans } from '@/components/fonts'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = baseMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <a className="skip" href="#content">
          Sari la conținut
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
