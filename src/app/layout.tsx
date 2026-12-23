import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { sans } from '@/components/fonts'
import { joined } from '@/components/Md'
import { Notice } from '@/components/Notice'
import { getGlobal } from '@/data/site'
import type { ListInfo } from '@/types'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { notice } = await getGlobal<ListInfo>('list')
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <a className="skip" href="#continut">
          Sari la conținut
        </a>
        <Header />
        <Notice {...notice} text={joined(notice.text)} />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

export const metadata = baseMetadata
