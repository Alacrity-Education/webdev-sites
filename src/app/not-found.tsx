import type { Metadata } from 'next'
import React from 'react'
import { Actions, Arcade } from '@/muzeu/ui'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Muzeul Memorial „Octavian Goga”',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <main id="continut">
      <section className="wrap hero">
        <div>
          <Arcade />
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Puteți continua de aici:</p>
          <Actions
            links={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Vizitare', href: '/vizitare' },
              { label: 'Patrimoniu', href: '/patrimoniu' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </section>
    </main>
  )
}
