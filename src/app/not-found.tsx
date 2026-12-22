import type { Metadata } from 'next'

import { PageHead } from '@/components/Parts'
import { meta } from '@/site/meta'

export const metadata: Metadata = meta('Pagina nu există', 'Pagina căutată nu există. Alegeți un muzeu sau mergeți la prima pagină.')

export default function NotFound() {
  return (
    <PageHead title="Pagina nu există" lead="Poate că adresa s-a schimbat. Alegeți un muzeu sau porniți de la prima pagină.">
      <p className="actions">
        <a className="btn" href="/muzee">Toate muzeele</a>
        <a className="btn btn-line" href="/">Prima pagină</a>
      </p>
    </PageHead>
  )
}
