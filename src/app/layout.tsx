import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={sans.variable} lang="hu">
      <body>
        <a className="skip" href="#tartalom">
          Ugrás a tartalomhoz
        </a>
        <Header />
        <main id="tartalom">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata = baseMetadata
