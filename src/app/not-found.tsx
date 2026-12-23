import type { Metadata } from 'next'
import React from 'react'
import { Call, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există' }

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există">
      <p>
        Adresa este greșită sau pagina a fost mutată. Mergeți la <a href="/">prima pagină</a> sau sunați la atelier.
      </p>
      <Call />
    </PageHead>
  )
}
