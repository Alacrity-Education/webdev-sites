import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME, baseMetadata } from '@/utilities/siteMetadata'
import { Shell } from './Shell'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Az oldal nem található.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Magyar kezdőlap', href: '/hu' },
          ],
        }}
        lang="ro"
      />
    </Shell>
  )
}
