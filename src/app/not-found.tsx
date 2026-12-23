import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Pagina nu există | Cibatex',
  'Adresa este greșită sau pagina a fost mutată.',
)

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" />
      <div className="wrap block">
        <p>Adresa este greșită sau pagina a fost mutată.</p>
        <div className="buttons">
          <a className="button" href="/">
            Prima pagină
          </a>
          <Tel className="button plain">Sunați: </Tel>
        </div>
      </div>
    </>
  )
}
