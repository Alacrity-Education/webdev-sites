import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { HolidayNotice } from '@/components/Hours'
import { getCompany } from '@/data/site'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { SITE_NAME, SITE_URL } from '@/utilities/siteMetadata'
import './globals.css'

// latin-ext carries ș and ț; without it they fall back to another font.
const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { holidays, holidayNotice } = await getCompany()
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <HolidayNotice periods={holidays} text={holidayNotice} />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.png', type: 'image/png', sizes: '48x48' }] },
  twitter: { card: 'summary_large_image' },
}
