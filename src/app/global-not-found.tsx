import type { Metadata } from 'next'
import React from 'react'
import { Document } from '@/components/Document'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = { ...baseMetadata, title: 'Pagina nu există | Optimatic Solutions', description: 'Nu există nicio pagină la această adresă.' }

export default function NotFound() {
  return (
    <Document lang="ro">
      <Hero
        hero={{
          title: 'Pagina nu există',
          lead: 'Adresa este greșită sau s-a schimbat. Folosiți meniul sau una dintre paginile de mai jos.',
          actions: [
            { label: 'Prima pagină', href: '/' },
            { label: 'Activitate', href: '/activitate' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
      <p className="wrap band" lang="en">
        This page does not exist. <a href="/en">Go to the home page in English</a>.
      </p>
    </Document>
  )
}
