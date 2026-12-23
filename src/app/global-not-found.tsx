import type { Metadata } from 'next'
import React from 'react'
import { Document } from '@/components/Document'
import { Hero } from '@/components/Hero'
import { baseMetadata } from '@/utilities/siteMetadata'

export const metadata: Metadata = { ...baseMetadata, title: 'Page not found | Green Seas', description: 'There is no page at this address.' }

export default function NotFound() {
  return (
    <Document lang="en">
      <Hero
        hero={{
          title: 'Page not found',
          lead: 'The address is wrong or has changed. Use the menu or one of the pages below.',
          actions: [
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
      <p className="wrap sources" lang="ro">
        Pagina nu există. <a href="/ro">Mergeți la prima pagină în română</a>.
      </p>
    </Document>
  )
}
