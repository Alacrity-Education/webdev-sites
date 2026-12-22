import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/site/Hero'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <main id="continut">
      <PageHero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.',
          links: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Program și bilete', href: '/program-si-bilete' },
            { label: 'Secțiile muzeului', href: '/sectii' },
          ],
        }}
      />
    </main>
  )
}
