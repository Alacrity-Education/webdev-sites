import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>
        Adresa este greșită sau pagina a fost mutată. Pentru programări, sunați la <Tel to={company.phones[0]} />.
      </p>
      <a className="button" href="/">
        Prima pagină
      </a>
    </PageHead>
  )
}
