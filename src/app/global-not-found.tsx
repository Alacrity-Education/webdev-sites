import type { Metadata } from 'next'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Hero } from '@/components/Hero'
import { getStrings } from '@/data/site'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import { sans } from './font'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default async function NotFound() {
  const t = await getStrings('ro')
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <Header lang="ro" t={t} />
        <main id="continut">
          <Hero
            hero={{
              title: 'Pagina nu a fost găsită',
              lead: 'Adresa nu există sau a fost schimbată.',
              actions: [
                { label: 'Prima pagină', href: '/' },
                { label: 'Contact', href: '/contact' },
              ],
            }}
            t={t}
          />
        </main>
        <Footer t={t} />
      </body>
    </html>
  )
}
