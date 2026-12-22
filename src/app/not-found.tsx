import type { Metadata } from 'next'
import React from 'react'
import { Actions } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <main id="continut">
      <section className="wrap hero">
        <div>
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Încearcă una dintre paginile de mai jos.</p>
          <Actions
            links={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Evenimente', href: '/evenimente' },
              { label: 'Cercuri artistice', href: '/cercuri-artistice' },
              { label: 'Informare publică', href: '/informare-publica' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </section>
    </main>
  )
}
