import type { Metadata } from 'next'
import React from 'react'
import { Actions, FortPlan } from '@/muzeu/ui'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Muzeul de Istorie Turda' }

export default function NotFound() {
  return (
    <main id="continut">
      <section className="wrap hero">
        <div>
          <FortPlan />
          <p className="kicker">404</p>
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">
            Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.
          </p>
          <Actions
            links={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Program și bilete', href: '/vizita' },
              { label: 'Expoziția permanentă', href: '/expozitia-permanenta' },
              { label: 'Evenimente', href: '/evenimente' },
            ]}
          />
        </div>
      </section>
    </main>
  )
}
