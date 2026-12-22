import type { Metadata } from 'next'
import React from 'react'

import { PageHero } from '@/blocks/site/Heroes'
import { Buttons, Section } from '@/components/ui'
import { Document, Shell, siteMetadata } from '@/site/document'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  ...siteMetadata,
  title: titleFor('Pagina nu a fost găsită'),
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" twin="/en">
        <PageHero lang="ro" title="Pagina nu a fost găsită" lead="Adresa nu există sau s-a schimbat." />
        <Section lang="ro">
          <Buttons
            lang="ro"
            links={[
              { label: 'Pagina principală', href: '/' },
              { label: 'Camere', href: '/camere' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
          <p className="note" lang="en">
            This page does not exist. <a href="/en">Go to the English home page</a>
          </p>
        </Section>
      </Shell>
    </Document>
  )
}
