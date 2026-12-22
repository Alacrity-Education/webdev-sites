import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/ccs/PageHero'
import { A } from '@/components/ccs/ui'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | CCS Iași' }

export default function NotFound() {
  return (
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
  )
}
