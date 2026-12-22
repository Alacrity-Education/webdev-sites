import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import { Shell } from './Shell'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa căutată nu există pe acest site.',
}

export default function GlobalNotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </Shell>
  )
}
