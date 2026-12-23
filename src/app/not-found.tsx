import type { Metadata } from 'next'
import React from 'react'
import { Buttons } from '@/components/Md'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Livco Design',
  description: 'Adresa nu există pe acest site. Mergi la prima pagină sau la contact.',
}

export default function NotFound() {
  return (
    <div className="wrap page-head missing">
      <h1>Pagina nu a fost găsită</h1>
      <p className="lead">Adresa nu există pe acest site. Mergi la prima pagină sau scrie-ne din pagina de contact.</p>
      <Buttons
        actions={[
          { label: 'Prima pagină', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
    </div>
  )
}
