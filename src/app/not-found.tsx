import type { Metadata } from 'next'
import React from 'react'

import { Antet, Text } from '@/site/blocuri'

export const metadata: Metadata = { title: 'Pagina nu există | Palatul Copiilor Craiova' }

export default function NotFound() {
  return (
    <>
      <Antet titlu="Pagina nu există" text="Adresa este greșită sau pagina a fost mutată." />
      <Text
        p={['Caută cercul potrivit sau întoarce-te la prima pagină.']}
        actiuni={[{ label: 'Toate cercurile', url: '/cercuri' }, { label: 'Prima pagină', url: '/' }]}
      />
    </>
  )
}
