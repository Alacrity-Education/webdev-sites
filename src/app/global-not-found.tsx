import type { Metadata } from 'next'

import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'
import { href } from '@/site/routes'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu există | Filarmonica Arad',
  description: 'Pagina căutată nu există. Mergeți la calendarul evenimentelor sau la prima pagină.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" page="home">
        <div className="wrap section">
          <h1>Pagina nu există</h1>
          <p className="lead">Poate că adresa s-⁠a schimbat.</p>
          <p className="actions">
            <a className="btn" href={href('events', 'ro')}>Calendar evenimente</a>
            <a className="btn btn-second" href="/">Prima pagină</a>
          </p>
          <p className="after" lang="en">This page does not exist. <a href={href('home', 'en')}>Go to the English home page</a></p>
        </div>
      </Shell>
    </Document>
  )
}
