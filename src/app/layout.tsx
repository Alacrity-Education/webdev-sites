import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { OfferBar } from '@/components/OfferBar'
import { sans } from '@/components/fonts'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { email } = await getGlobal<Contact>('contact')
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <OfferBar email={email} />
      </body>
    </html>
  )
}

export const metadata = baseMetadata
