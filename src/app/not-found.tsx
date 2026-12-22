import type { Metadata } from 'next'

import { PageHead } from '@/components/Parts'
import { page } from '@/site/meta'

export const metadata: Metadata = page('Pagina nu există', 'Pagina căutată nu există. Mergeți la program, la repertoriu sau la prima pagină.')

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Poate că adresa s-a schimbat sau spectacolul a ieșit din repertoriu." />
      <div className="wrap section">
        <p className="actions">
          <a className="btn" href="/program">Program</a>
          <a className="btn btn-line" href="/repertoriu">Repertoriu</a>
          <a className="btn btn-line" href="/">Prima pagină</a>
        </p>
      </div>
    </>
  )
}
