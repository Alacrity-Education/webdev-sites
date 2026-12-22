import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/ccs/PageHero'
import { Shell } from '@/components/ccs/Shell'
import { A } from '@/components/ccs/ui'

import './(frontend)/globals.css'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | CCS Iași',
  description: 'Adresa căutată nu există pe acest site.',
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export default function GlobalNotFound() {
  return (
    <Shell>
      <main id="continut">
        <PageHero
          title="Pagina asta nu e în program"
          lead="Adresa nu există sau s-a schimbat (eroarea 404)."
        />
        <div className="wrap section">
          <ul className="notfound">
            {[
              ['Cluburi', '/cluburi'],
              ['Evenimente', '/evenimente'],
              ['Săli', '/sali'],
              ['Pagina principală', '/'],
            ].map(([label, href]) => (
              <li key={href}>
                <A href={href!}>{label}</A>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </Shell>
  )
}
