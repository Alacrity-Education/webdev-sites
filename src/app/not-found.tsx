import type { Metadata } from 'next'
import React from 'react'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>Adresa este greșită sau pagina a fost mutată. Pentru programări, sunați la 0733 118 822.</p>
      <a className="button plain" href="/">
        Prima pagină
      </a>
    </PageHead>
  )
}
