import type { Metadata } from 'next'

import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'
import { href } from '@/site/routes'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu există | Filarmonica de Stat Târgu Mureș',
  description: 'Pagina căutată nu există. Mergeți la programul concertelor sau la prima pagină.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" page="home">
        <div className="wrap block block-last lost">
          <p className="lost-code" aria-hidden="true">404</p>
          <div>
            <h1>Pagina nu există</h1>
            <p className="lead">Poate că adresa s-a schimbat sau concertul a fost mutat în arhivă.</p>
            <p className="actions">
              <a className="btn btn-red" href={href('concerts', 'ro')}>Programul concertelor</a>
              <a className="btn btn-outline" href="/">Prima pagină</a>
            </p>
            <p lang="hu">Az oldal nem található. <a href={href('concerts', 'hu')}>A hangversenyek műsora magyarul</a></p>
          </div>
        </div>
      </Shell>
    </Document>
  )
}
