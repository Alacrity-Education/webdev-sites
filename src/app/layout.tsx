import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="it">
      <body>
        <a className="skip" href="#contenuto">
          Vai al contenuto
        </a>
        <Header />
        <main id="contenuto">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata = baseMetadata
