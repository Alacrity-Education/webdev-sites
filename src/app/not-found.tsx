import type { Metadata } from 'next'

import { meta } from '@/site/meta'

export const metadata: Metadata = meta('Pagina nu există', 'Pagina căutată nu există. Mergeți la prima pagină sau la programul de vizitare.')

export default function NotFound() {
  return (
    <div className="wrap lost">
      <img src="/corb.svg" width={150} height={139} alt="" />
      <div>
        <h1>Pagina nu există</h1>
        <p className="lead">Poate că adresa s-a schimbat. Porniți de la prima pagină sau vedeți programul de vizitare.</p>
        <p className="actions">
          <a className="btn" href="/">Prima pagină</a>
          <a className="btn btn-line" href="/info-vizitatori">Program și tarife</a>
        </p>
      </div>
    </div>
  )
}
