import type { Metadata } from 'next'

import { TAXI } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Note, Picture, Published, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Taxi: dispecerat 0242 312 191',
  description: 'Dispeceratul taxi Ali Trans Com din Călărași: 0242 312 191. Autoturisme Dacia Logan, Chevrolet, Renault Symbol și Hyundai Tucson.',
}

const cars = [['Dacia Logan', 32], ['Chevrolet', 10], ['Renault Symbol', 3], ['Hyundai Tucson 4x4', 1]] as const

export default function Page() {
  return (
    <>
      <Head
        className="head-taxi"
        title="Taxi"
        lead="Sunați la dispecerat, iar mașina ajunge la dumneavoastră în cel mai scurt timp posibil."
        photo={photos.taxiDoor}
      >
        <p className="big-phone"><Tel n={TAXI} /></p>
      </Head>
      <div className="wrap section two">
        <section>
          <h2>46 de autoturisme, la <Published /></h2>
          <dl className="prices">
            {cars.map(([name, n]) => <div key={name}><dt>{name}</dt><dd>{n}</dd></div>)}
          </dl>
          <Note>Mașinile Chevrolet și Renault Symbol au instalație GPL din fabrică.</Note>
        </section>
        <section>
          <h2>Tarife</h2>
          <Gap>Tarifele și programul dispeceratului. Până la completare, întrebați la <Tel n={TAXI} />.</Gap>
        </section>
      </div>
      <div className="wrap shots section-tail">
        <Picture photo={photos.taxiBlack} />
        <Picture photo={photos.taxiRow} />
        <Picture photo={photos.taxiWhite} />
      </div>
    </>
  )
}
