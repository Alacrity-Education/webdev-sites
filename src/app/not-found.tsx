import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/cmc/Heroes'
import { Button } from '@/components/cmc/ui'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Casa Municipală de Cultură Făgăraș',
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
          <Button link={{ label: 'Evenimente', href: '/evenimente' }} line />
          <Button link={{ label: 'Contact', href: '/contact' }} line />
        </p>
      </section>
    </>
  )
}
