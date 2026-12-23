import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = { title: { absolute: 'Pagina nu există | Auto-Dom Luduș' } }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>
        Adresa este greșită sau pagina a fost mutată. Pentru programări, sunați la <Tel to={company.service} />.
      </p>
      <a className="button" href="/">
        Prima pagină
      </a>
    </PageHead>
  )
}
