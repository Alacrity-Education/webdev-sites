import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/site/Heroes'
import { Button } from '@/components/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Pagina nu a fost găsită"
        lead="Adresa nu există sau s-a schimbat (eroarea 404)."
      />
      <section className="section">
        <p className="wrap buttons">
          <Button link={{ label: 'Pagina principală', href: '/' }} />
          <Button link={{ label: 'Festivaluri', href: '/festivaluri' }} line />
          <Button link={{ label: 'Contact', href: '/contact' }} line />
        </p>
      </section>
    </>
  )
}
