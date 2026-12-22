import type { Metadata } from 'next'

import { Tel } from '@/components/Bits'
import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu există | Autosport',
  description: 'Pagina căutată nu există. Mergeți la prima pagină sau sunați la service.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" page="home">
        <div className="wrap section lost">
          <img src="/brand/4x4.svg" width={1940} height={1130} alt="" />
          <h1>Pagina nu există</h1>
          <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
          <p><a className="btn" href="/">Prima pagină</a></p>
          <p>Service: <Tel to="service" /></p>
          <p lang="hu">Az oldal nem található. <a href="/hu">Kezdőlap magyarul</a></p>
        </div>
      </Shell>
    </Document>
  )
}
