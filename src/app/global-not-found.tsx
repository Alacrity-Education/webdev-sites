import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { baseMetadata, SITE_NAME } from '@/utilities/siteMetadata'
import RootLayout from './(ro)/layout'

export const metadata: Metadata = {
  ...baseMetadata,
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <RootLayout>
      <Hero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată.',
          actions: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Membrii FONSS', href: '/membrii-fonss' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </RootLayout>
  )
}
