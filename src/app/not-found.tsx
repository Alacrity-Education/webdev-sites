import type { Metadata } from 'next'
import React from 'react'
import { Actions } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <main id="continut">
      <section className="hero">
        <div className="wrap">
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.</p>
          <Actions
            links={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Cotizații pescuit', href: '/tarife/cotizatii-pescuit' },
              { label: 'Bazine de pescuit', href: '/pescuit/bazine-in-folosinta' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </section>
    </main>
  )
}
