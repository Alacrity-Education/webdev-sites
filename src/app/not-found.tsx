import type { Metadata } from 'next'
import React from 'react'
import { Actions } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <section className="wrap hero">
      <h1>Pagina nu a fost găsită</h1>
      <p className="lead">Adresa nu există sau a fost schimbată. De aici puteți ajunge la paginile cele mai căutate.</p>
      <Actions
        links={[
          { label: 'Acasă', href: '/' },
          { label: 'Vizitare', href: '/vizitare' },
          { label: 'Expoziții', href: '/expozitii/permanente' },
          { label: 'Evenimente culturale', href: '/evenimente' },
        ]}
      />
    </section>
  )
}
