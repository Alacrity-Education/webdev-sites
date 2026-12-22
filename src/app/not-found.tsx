import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: `Pagina nu a fost găsită | ${SITE_NAME}` }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată.',
        actions: [
          { label: 'Pagina de început', href: '/' },
          { label: 'Anunțuri', href: '/anunturi' },
        ],
      }}
    />
  )
}
