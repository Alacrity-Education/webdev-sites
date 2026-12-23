import type { Metadata } from 'next'

import { counties } from '@content/coverage'
import { speeds } from '@content/services'
import { Head, Tel } from '@/components/Bits'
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
              <strong>București.</strong> Pentru expediții spre sau din București, sunați înainte la <Tel />.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
