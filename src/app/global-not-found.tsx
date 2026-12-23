import type { Metadata } from 'next'
import React from 'react'
import { Document } from '@/components/Document'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Ruady Service',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Folosiți meniul ori mergeți la una dintre paginile de mai jos.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
        lang="ro"
      />
      <p className="wrap band" lang="en">
        This page does not exist. Go to the <a href="/en">English home page</a>.
      </p>
    </Document>
  )
}
