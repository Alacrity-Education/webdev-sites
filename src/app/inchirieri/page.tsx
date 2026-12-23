import type { Metadata } from 'next'

import { PHONE, official } from '@content/company'
import { fleet } from '@content/photos'
import { AskByMail, CallButton, Gap, PageHead, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = { title: 'Închirieri microbuze', description: 'Microbuze Mercedes de 20 de locuri, cu aer condiționat, pentru nunți, botezuri și alte curse organizate. Sună la Viltrans, Râmnicu Vâlcea: 0745 641 805.' }

export default function Page() {
  return (
    <>
      <PageHead title="Închirieri microbuze" lead="Mijloace de transport speciale pentru ocazii speciale: nunți, botezuri sau alte curse organizate." />
      <div className="wrap section">
        <dl className="facts">
          <div><dt>Locuri</dt><dd>20</dd></div>
          <div><dt>Marca</dt><dd>Mercedes</dd></div>
          <div><dt>Dotare</dt><dd>aer condiționat</dd></div>
        </dl>
        <p className="buttons">
          <CallButton n={PHONE} />
          <AskByMail
            subject="Cerere de ofertă: închiriere microbuz"
            lines={['Data și ora plecării', 'Locul plecării', 'Destinația', 'Data întoarcerii', 'Numărul de persoane', 'Ocazia (nuntă, botez, altă cursă)', 'Telefon']}
          >
            Cere ofertă prin e-mail
          </AskByMail>
        </p>
        <p>Spune-ne data, traseul și numărul de persoane și întreabă ce microbuz este disponibil.</p>
        <Gap>tarifele și condițiile de închiriere, numărul de microbuze disponibile.</Gap>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Microbuzele noastre</h2>
          <ul className="gallery">{fleet.map((p) => <li key={p.id}><Picture photo={p} /></li>)}</ul>
          <Source page={official.hire} />
        </div>
      </section>
    </>
  )
}
