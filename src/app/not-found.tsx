import type { Metadata } from 'next'
import React from 'react'
import { Actions } from '@/mav/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <section className="wrap hero">
      <div>
        <p className="kicker">404</p>
        <h1>Pagina nu a fost găsită</h1>
        <p className="lead">Adresa nu există sau a fost schimbată. Încercați una dintre paginile de mai jos.</p>
        <Actions
          links={[
            { label: 'Prima pagină', href: '/' },
            { label: 'Evenimente', href: '/evenimente' },
            { label: 'Program și tarife', href: '/vizitare' },
          ]}
        />
      </div>
    </section>
  )
}
