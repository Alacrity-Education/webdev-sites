import type { Metadata } from 'next'
import { PageHead } from '@/components/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <PageHead
      hero={{
        title: 'Pagina nu a fost găsită',
        lead: 'Adresa nu există sau a fost schimbată.',
        actions: [
          { label: 'Prima pagină', href: '/' },
          { label: 'Contact', href: '/contact' },
        ],
      }}
    />
  )
}
