import type { Metadata } from 'next'
import React from 'react'
import { A } from '@/muzeu/ui'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Muzeul de Istorie Turda' }

export default function NotFound() {
  return (
    <main id="continut">
      <section className="hero hero-plain">
        <div className="wrap">
          <div className="hero-text">
            <p className="hero-date">404</p>
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.</p>
            <ul className="actions">
              <li><A href="/" className="more">Pagina de început</A></li>
              <li><A href="/vizita" className="more">Program și bilete</A></li>
              <li><A href="/expozitia-permanenta" className="more">Expoziția permanentă</A></li>
              <li><A href="/evenimente" className="more">Evenimente</A></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
