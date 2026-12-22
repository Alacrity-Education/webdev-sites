import type { Metadata } from 'next'
import { Document } from '@/components/Document'
import { RenderPage } from '@/components/RenderPage'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <RenderPage
        page={{
          id: 0,
          slug: '404',
          lang: 'ro',
          pair: 'en',
          title: 'Pagina nu a fost găsită',
          meta: { description: '' },
          layout: [],
          hero: {
            title: 'Adresă greșită',
            lead: 'Pagina căutată nu există sau s-a mutat. Folosiți meniul ori mergeți la pagina de început.',
            room: 'contact',
            alt: 'Desen: cutia poștală a Casei de Traduceri',
            actions: [
              { label: 'Pagina de început', href: '/' },
              { label: 'English', href: '/en' },
            ],
          },
        }}
      />
    </Document>
  )
}
