import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { display, sans } from '@/components/fonts'
import { OfferBar } from '@/components/OfferBar'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${sans.variable} ${display.variable}`} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <OfferBar />
      </body>
    </html>
  )
}

export const metadata = baseMetadata
