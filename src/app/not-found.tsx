import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/site/Hero'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită'), description: 'Adresa nu există sau a fost schimbată.' }

export default function NotFound() {
  return (
    <main id="continut">
      <PageHero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.',
          links: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Festivalul Județean de Folclor', href: '/festivalul-judetean-de-folclor' },
            { label: 'Noutăți', href: '/noutati' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </main>
  )
}
