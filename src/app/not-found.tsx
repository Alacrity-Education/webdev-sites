import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/site/Hero'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <main id="continut">
      <PageHero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.',
          links: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Festivaluri', href: '/festivaluri' },
            { label: 'Școala Populară de Arte', href: '/scoala-populara-de-arte' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </main>
  )
}
