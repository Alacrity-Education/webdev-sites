import type { Metadata } from 'next'
import React from 'react'
import { Buttons } from '@/components/Md'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Megaflex',
  description: 'Adresa nu există pe acest site. Mergeți la prima pagină sau la produse.',
}

export default function NotFound() {
  return (
    <div className="wrap page-head missing">
      <h1>Pagina nu a fost găsită</h1>
      <p className="lead">Adresa nu există pe acest site.</p>
      <Buttons
        actions={[
          { label: 'Prima pagină', href: '/' },
          { label: 'Produse', href: '/produse' },
        ]}
      />
    </div>
  )
}
