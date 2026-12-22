import type { Metadata } from 'next'
import React from 'react'

import { Antet, TextSimplu } from '@/site/blocuri'

export const metadata: Metadata = { title: 'Pagina nu există | Palatul Copiilor Deva' }

export default function NotFound() {
  return (
    <>
      <Antet titlu="Pagina nu există" text="Adresa este greșită sau pagina a fost mutată." />
      <TextSimplu
        p={['Pornește de la lista cercurilor sau de la prima pagină.']}
        actiuni={[{ label: 'Toate cercurile', url: '/cercuri' }, { label: 'Prima pagină', url: '/' }]}
      />
    </>
  )
}
