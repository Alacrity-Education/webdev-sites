import type { Metadata } from 'next'
import React from 'react'
import { Hero } from '@/components/Hero'
import { Shell } from '@/components/Shell'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Produse', href: '/produse' },
            { label: 'Servicii', href: '/servicii' },
            { label: 'English', href: '/en' },
          ],
        }}
        lang="ro"
      />
    </Shell>
  )
}
