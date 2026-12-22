import type { Metadata } from 'next'

import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'
import { href } from '@/site/routes'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu există | Ansamblul „Mureșul”',
  description: 'Pagina căutată nu există. Mergeți la spectacole sau la prima pagină.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" page="home">
        <div className="wrap section">
          <h1>Pagina nu există</h1>
          <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
          <p className="actions">
            <a className="btn" href="/">Prima pagină</a>
            <a className="btn btn-second" href={href('shows', 'ro')}>Repertoriu</a>
          </p>
          <p className="after" lang="hu">Az oldal nem található. <a href="/hu">Nyitóoldal magyarul</a></p>
        </div>
      </Shell>
    </Document>
  )
}
