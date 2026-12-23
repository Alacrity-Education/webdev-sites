import React from 'react'
import { PageHead, Tel, WorkList } from '@/components/Bits'
import { pageMeta } from '@/site/meta'
import { quickWorks } from '@/site/works'

export const metadata = pageMeta(
  'Service rapid',
  'Ulei, frâne, baterie, bujii, anvelope, freon și alte lucrări rapide la Klass Auto-Moto, Bacău. Telefon 0742 180 355.',
)

export default function Quick() {
  return (
    <>
      <PageHead title="Service rapid">
        <p>Lucrări mai mici, de întreținere și înlocuire. Sunați înainte, ca să aflați prețul și când puteți veni.</p>
        <Tel className="button">Sunați: </Tel>
      </PageHead>
      <section className="wrap block">
        <h2>Ce schimbăm sau completăm</h2>
        <WorkList works={quickWorks} />
        <p>
          Pentru motor, transmisie, direcție și geometrie, vedeți <a href="/service-auto">toate lucrările de service</a>.
        </p>
      </section>
    </>
  )
}
