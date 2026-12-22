import type { Metadata } from 'next'

import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu există | Parcul Național Ceahlău',
  description: 'Pagina căutată nu există. Mergeți la trasee sau la prima pagină.',
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" twin="/en">
        <div className="wrap section">
          <h1>Aici nu duce niciun marcaj</h1>
          <p className="lead">Pagina căutată nu există. Poate că adresa s-a schimbat.</p>
          <p className="actions">
            <a className="btn" href="/trasee-turistice">Trasee turistice</a>
            <a className="btn btn-line" href="/">Prima pagină</a>
          </p>
          <p className="note" lang="en">This page does not exist. <a href="/en">Go to the English home page</a></p>
        </div>
      </Shell>
    </Document>
  )
}
