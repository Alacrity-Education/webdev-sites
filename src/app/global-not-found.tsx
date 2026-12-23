import type { Metadata } from 'next'
import React from 'react'
import { Document } from '@/components/Document'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = { ...baseMetadata, title: 'Pagina nu există | VALTRYP', description: 'Această adresă nu există pe site.' }

export default function NotFound() {
  return (
    <Document lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu există',
          lead: 'Adresa este greșită sau s-a schimbat. Folosiți meniul ori una dintre paginile de mai jos.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Produse', href: '/produse' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
      <p className="wrap sources" lang="en">
        This page does not exist. <a href="/en">Go to the English home page</a>.
      </p>
    </Document>
  )
}
