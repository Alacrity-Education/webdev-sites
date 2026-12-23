import type { Metadata } from 'next'

import { Shell } from '@/components/Shell'
import { sans } from '@/site/fonts'

import './site-menu.css'
import './globals.css'

export const metadata: Metadata = { title: 'Pagina nu există | Manolo Arad', description: 'Pagina căutată nu există.', icons: { icon: '/brand/favicon.svg' } }

export default function NotFound() {
  return (
    <html lang="ro" className={sans.variable}>
      <body>
        <Shell lang="ro">
          <div className="wrap inner" data-plain>
            <div className="inner-head">
              <h1>Pagina nu există</h1>
              <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
              <p className="buttons"><a className="btn" href="/">Prima pagină</a><a className="btn btn-line" href="/contact">Contact</a></p>
              <p lang="en">This page does not exist. <a href="/en">Go to the English home page</a></p>
            </div>
          </div>
        </Shell>
      </body>
    </html>
  )
}
