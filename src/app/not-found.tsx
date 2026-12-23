import type { Metadata } from 'next'
import React from 'react'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>Adresa este greșită sau pagina a fost mutată. Alegeți altă pagină din meniu ori sunați-ne la numărul de sus.</p>
      <a className="button" href="/">
        Prima pagină
      </a>
    </PageHead>
  )
}
