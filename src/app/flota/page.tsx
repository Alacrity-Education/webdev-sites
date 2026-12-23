import type { Metadata } from 'next'

import { COACH_SEATS, MINIBUS_SEATS } from '@content/company'
import { fleet } from '@content/photos'

import { CallButton, Gap, PageHead } from '@/components/Bits'
import { Gallery } from '@/components/Gallery'

export const metadata: Metadata = {
  title: 'Flota',
  description: 'Fotografii cu microbuzele și autocarele Mc Daniels, în exterior și în interior.',
}

export default function Fleet() {
  return (
    <>
      <PageHead title="Flota" lead={`Microbuze cu ${MINIBUS_SEATS} de locuri și autocare cu ${COACH_SEATS} de locuri.`} />
      <div className="wrap section">
        {fleet.map((v) => (
          <section className="vehicle" key={v.title}>
            <h2>{v.title}</h2>
            <Gallery photos={v.photos} label={v.title} />
          </section>
        ))}
        <Gap>numărul de locuri și dotările fiecărei mașini.</Gap>
        <p className="buttons"><CallButton /> <a className="btn btn-line" href="/transport-ocazional">Transport ocazional</a></p>
      </div>
    </>
  )
}
