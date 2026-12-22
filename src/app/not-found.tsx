import type { Metadata } from 'next'
import React from 'react'

import { Antet, TextSimplu } from '@/site/blocuri'

export const metadata: Metadata = { title: 'Pagina nu există | ADI Eco-Metropolitan Cluj' }

export default function NotFound() {
  return (
    <>
      <Antet titlu="Pagina nu există" text="Adresa este greșită sau pagina a fost mutată." />
      <TextSimplu
        p={['Pornește de la operatorul localității tale sau de la prima pagină.']}
        actiuni={[{ label: 'Caută localitatea', url: '/operator' }, { label: 'Prima pagină', url: '/' }]}
      />
    </>
  )
}
