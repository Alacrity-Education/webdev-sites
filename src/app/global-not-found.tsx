import type { Metadata } from 'next'
import React from 'react'

import { Fish } from '@/components/flag/Logo'
import { Shell } from '@/components/flag/Shell'
import { Buttons } from '@/components/flag/ui'

import './(frontend)/globals.css'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | FLAG Dobrogea Sud',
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
            <Fish />
          </div>
        </div>
        <div className="wrap section">
          <Buttons
            links={[
              { label: 'Pagina principală', href: '/' },
              { label: 'Apeluri și termene', href: '/apeluri' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </main>
    </Shell>
  )
}
