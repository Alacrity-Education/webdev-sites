import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Cosmetică auto',
  'Boxa de detailing auto de la Klass Auto-Moto, Bacău, a devenit boxă de mecanică auto. Telefon 0742 180 355.',
)

export default function Cosmetics() {
  return (
    <PageHead title="Cosmetică auto">
      <p className="lead">
        Din motive obiective, boxa destinată pentru detailing auto a fost transformată în boxă pentru mecanică auto.
      </p>
      <p>
        Polish profesional: sunați înainte, ca să aflați dacă se face și cât costă.
      </p>
      <div className="buttons">
        <Tel className="button">Sunați: </Tel>
        <a className="button plain" href="/service-auto#lucrari">
          Lucrări de service
        </a>
      </div>
    </PageHead>
  )
}
