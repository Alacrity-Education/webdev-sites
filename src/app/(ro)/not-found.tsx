import Link from 'next/link'
import React from 'react'
import { Mark } from '@/site/components/Mark'
import { ROUTES } from '@/site/i18n'

export const metadata = { title: 'Pagina nu există | Centrul Cultural Carei', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="wrap lost">
      <Mark size={120} />
      <h1>Pagina nu există</h1>
      <p className="intro">Poate s-a mutat sau adresa e scrisă greșit. Programul e la un clic distanță.</p>
      <p className="actions">
        <Link className="btn btn-dark" href={ROUTES.program.ro}>
          Vezi programul
        </Link>
        <Link className="more" href="/">
          Pagina de start
        </Link>
      </p>
      <div lang="hu">
        <h2>Az oldal nem található</h2>
        <p>
          Lehet, hogy elköltözött, vagy elírás van a címben. <a href={ROUTES.program.hu}>Tovább a műsorhoz</a>
        </p>
      </div>
    </div>
  )
}
