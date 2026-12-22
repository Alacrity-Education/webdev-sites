import type { Metadata } from 'next'
import React from 'react'
import { Actions, Meteor } from '@/sarm/ui'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | SARM',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <main id="continut">
      <section className="wrap hero">
        <div>
          <Meteor />
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.</p>
          <Actions
            links={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Calendarul evenimentelor', href: '/evenimente' },
              { label: 'Despre SARM', href: '/despre' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </section>
    </main>
  )
}
