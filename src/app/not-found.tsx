import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <div className="not-found">
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată.',
          actions: [
            { label: 'Magazin', href: '/magazin' },
            { label: 'Atelier producție', href: '/atelier' },
          ],
        }}
      />
    </div>
  )
}
