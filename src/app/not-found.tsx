import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/site/Hero'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <main id="continut">
      <PageHero
        hero={{
          title: 'Aici nu e nicio șură',
          lead: 'Pagina căutată nu există sau adresa ei s-a schimbat. Încearcă una dintre paginile de mai jos.',
          links: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Spectacole', href: '/spectacole' },
            { label: 'Proiecte', href: '/proiecte' },
          ],
        }}
      />
    </main>
  )
}
