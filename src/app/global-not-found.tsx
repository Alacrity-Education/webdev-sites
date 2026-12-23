import type { Metadata } from 'next'
import React from 'react'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { sans } from '@/components/fonts'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

export default function GlobalNotFound() {
  return (
    <html className={sans.variable} lang="ro">
      <body>
        <Shell lang="ro" other="/en">
          <Hero
            hero={{
              title: 'Pagina nu a fost găsită',
              lead: 'Adresa nu există sau a fost schimbată. Căutați piesa în lista de produse sau sunați-ne.',
              actions: [
                { label: 'Produse', href: '/produse' },
                { label: 'Pagina de început', href: '/' },
                { label: 'Contact', href: '/contact' },
              ],
            }}
            lang="ro"
          />
        </Shell>
      </body>
    </html>
  )
}
