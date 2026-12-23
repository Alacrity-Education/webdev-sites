import type { Metadata } from 'next'

import { counties } from '@content/coverage'
import { docs } from '@content/company'
import { speeds } from '@content/services'
import { Head, Source, Tel } from '@/components/Bits'
import { CoverageMap } from '@/components/CoverageMap'

export const metadata: Metadata = {
  title: 'Acoperire',
  description: 'Harta Transilvania Post: 15 județe, 23 de localități marcate, și serviciile Prima Oră, 24 și 48.',
}

export default function Page() {
  return (
    <>
      <Head title="Acoperire" lead="Livrăm în 15 județe din Transilvania și din vest. Harta marchează 23 de localități." />
      <section className="wrap section cover">
        <CoverageMap className="map-yellow" />
        <ul className="terms">
          {speeds.map((s) => <li key={s.name}><h2>{s.name}</h2><p>{s.text}</p></li>)}
        </ul>
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Localitățile marcate, pe județe</h2>
          <dl className="counties">
            {counties.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.towns.map((t) => t.name).join(', ')}</dd></div>)}
          </dl>
          <div className="prose">
            <p>
              <strong>București.</strong> <a href={docs.terms}>Condițiile generale</a> din 30 octombrie 2024 cuprind și Bucureștiul,
              care nu apare pe hartă. Pentru expediții spre sau din București, sunați înainte la <Tel />.
            </p>
            <Source page="pagini/acoperire.html">Localitățile sunt cele de pe harta oficială, iar județele sunt cele din condițiile generale.</Source>
          </div>
        </div>
      </section>
    </>
  )
}
