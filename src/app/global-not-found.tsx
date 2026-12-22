import type { Metadata } from 'next'
import React from 'react'

import { Shell } from '@/components/gal/Shell'
import { Buttons } from '@/components/gal/ui'

import './(frontend)/globals.css'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | GAL Valea Siretului de Sus',
  description: 'Adresa căutată nu există pe acest site.',
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export default function GlobalNotFound() {
  return (
    <Shell>
      <main id="continut">
        <div className="page-head">
          <div className="wrap">
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">Adresa nu există sau s-a schimbat (eroarea 404).</p>
          </div>
        </div>
        <div className="wrap page-404">
          <Buttons
            links={[
              { label: 'Pagina principală', href: '/' },
              { label: 'Sesiuni de finanțare', href: '/sesiuni' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </main>
    </Shell>
  )
}
