import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>
        Adresa este greșită sau pagina a fost mutată. Pentru utilaje, piese sau service, sunați la <Tel />.
      </p>
      <a className="button plain" href="/">
        Prima pagină
      </a>
    </PageHead>
  )
}
