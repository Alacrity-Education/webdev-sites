import type { Metadata } from 'next'
import React from 'react'
import { Actions, Waymark } from '@/site/ui'
import { titleFor } from '@/utilities/siteMetadata'

export const metadata: Metadata = { title: titleFor('Pagina nu a fost găsită') }

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <Waymark mark={{ shape: 'cruce', color: 'rosu' }} size={72} />
      <h1>Pagina nu a fost găsită</h1>
      <p>Adresa nu există sau a fost mutată. Întoarceți-vă la pagina principală sau vedeți traseele.</p>
      <Actions
        items={[
          { label: 'Pagina principală', href: '/' },
          { label: 'Trasee marcate', href: '/trasee' },
        ]}
      />
    </div>
  )
}
