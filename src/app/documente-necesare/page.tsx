import React from 'react'
import { Page } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Documente necesare pentru ITP',
  'Cele patru documente pe care le aduceți la inspecția tehnică periodică la M&V Auto, Cluj-Napoca.',
)

export default function Documents() {
  return (
    <Page lead="Aduceți toate cele patru documente la stație, în ziua programării." title="Documente necesare pentru ITP">
      <ol className="docs">
        <li>
          <h2>Cartea de identitate a autovehiculului</h2>
          <p>
            Se admite copia, ștampilată „conform cu originalul”, dacă autovehiculul este în leasing sau este înregistrat pe o
            societate comercială cu sediul în alt județ decât Cluj și cu punct de lucru în județul Cluj.
          </p>
        </li>
        <li>
          <h2>Certificatul de înmatriculare al autovehiculului</h2>
        </li>
        <li>
          <h2>Asigurarea obligatorie a autovehiculului</h2>
          <p>Trebuie să fie valabilă în data inspecției.</p>
        </li>
        <li>
          <h2>Actul de identitate al persoanei care prezintă vehiculul</h2>
        </li>
      </ol>
    </Page>
  )
}
