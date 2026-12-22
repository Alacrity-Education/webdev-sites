import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/site/blocks'
import { Buttons } from '@/components/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

import { Shell, shellMetadata } from './Shell'

export const metadata: Metadata = {
  ...shellMetadata,
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function GlobalNotFound() {
  return (
    <Shell lang="ro">
      <PageHero title="Pagina nu a fost găsită" lead="Adresa nu există sau s-a schimbat (eroarea 404)." />
      <section className="section">
        <div className="wrap">
          <Buttons
            links={[
              { label: 'Pagina principală', href: '/' },
              { label: 'Filiale teritoriale', href: '/despre-noi/filiale-teritoriale' },
              { label: 'English home page', href: '/en' },
            ]}
          />
        </div>
      </section>
    </Shell>
  )
}
