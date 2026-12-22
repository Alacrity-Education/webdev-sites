import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/muzeu/Hero'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Muzeul Județean Botoșani' }

export default function NotFound() {
  return (
    <main id="continut">
      <PageHero
        hero={{
          title: 'Pagina nu a fost găsită',
          lead: 'Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.',
          links: [
            { label: 'Pagina de început', href: '/' },
            { label: 'Secții', href: '/sectii' },
            { label: 'Program și tarife', href: '/program-si-tarife' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </main>
  )
}
