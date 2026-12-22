import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/site/Heroes'
import { Buttons } from '@/components/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <>
      <PageHero title="Pagina nu a fost găsită" lead="Adresa nu există sau s-a schimbat (eroarea 404)." />
      <section className="section">
        <div className="wrap">
          <Buttons
            links={[
              { label: 'Pagina principală', href: '/' },
              { label: 'Calendar competițional', href: '/calendar-competitional' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
      </section>
    </>
  )
}
