import type { Metadata } from 'next'

import { PageHead } from '@/components/Parts'
import { meta } from '@/site/meta'

export const metadata: Metadata = meta('Pagina nu există', 'Pagina căutată nu există. Porniți de la prima pagină sau de la Muzeul Satului.')

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există" lead="Poate că adresa s-a schimbat. Porniți de la prima pagină sau vedeți casele din Muzeul Satului.">
      <p className="actions">
        <a className="btn" href="/">Prima pagină</a>
        <a className="btn btn-line" href="/muzeul-satului">Muzeul Satului</a>
      </p>
    </PageHead>
  )
}
