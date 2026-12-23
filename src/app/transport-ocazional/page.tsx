import type { Metadata } from 'next'

import { COACH_SEATS, MINIBUS_SEATS, PHONE_HOURS } from '@content/company'
import { coach, minibus } from '@content/photos'

import { CallButton, Gap, OfferMail, PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport ocazional',
  description: 'Microbuze de 14–30 de locuri și autocare de 50–68 de locuri pentru evenimente, excursii, delegații, conferințe și tabere școlare.',
}

const occasions = [
  ['Evenimente', 'Evenimente speciale, baluri și diverse ceremonii'],
  ['Afaceri', 'Călătorii de afaceri, conferințe, transport către și de la întâlniri de afaceri'],
  ['Protocol', 'Servicii de protocol și transport pentru delegații'],
  ['Călătorii', 'Excursii, călătorii de agrement, tururi de oraș și tururi de țară'],
  ['Școli', 'Tabere școlare'],
  ['Curse speciale', 'Transportul persoanelor către un punct stabilit'],
]

export default function Hire() {
  return (
    <>
      <PageHead title="Transport ocazional de persoane" lead="Microbuze și autocare pentru grupuri. Vă consiliem în organizarea călătoriilor, vacanțelor și evenimentelor." />
      <section className="wrap section">
        <h2 className="sr">Microbuze și autocare</h2>
        <ul className="vehicles">
          <li><Picture photo={minibus} eager /><h3>Microbuze</h3><p className="big">{MINIBUS_SEATS} de locuri</p></li>
          <li><Picture photo={coach} eager /><h3>Autocare</h3><p className="big">{COACH_SEATS} de locuri</p></li>
        </ul>
      </section>
      <section className="wrap section-tail">
        <h2>Pentru ce ocazii</h2>
        <dl className="occasions">
          {occasions.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      <section className="band">
        <div className="wrap section offer">
          <div className="flow">
            <h2>Cereți o ofertă</h2>
            <p>Sunați ({PHONE_HOURS}) sau scrieți un e-mail. Pregătiți:</p>
            <ul className="ticks">
              <li>data și ora plecării și a întoarcerii</li>
              <li>locul plecării și destinația</li>
              <li>numărul de persoane</li>
            </ul>
            <p className="buttons"><CallButton /> <OfferMail /></p>
          </div>
          <Gap>tarifele și condițiile de închiriere.</Gap>
        </div>
      </section>
    </>
  )
}
