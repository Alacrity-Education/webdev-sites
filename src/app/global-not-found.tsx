import type { Metadata } from 'next'
import { Document } from '@/components/Document'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | General Industry',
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
            { label: 'Prima pagină', href: '/' },
            { label: 'Mărci și catalog', href: '/distributie' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
        lang="ro"
      />
    </Document>
  )
}
