import type { Metadata } from 'next'

import { COACH_SEATS, MINIBUS_SEATS, NAME, STREET } from '@content/company'
import { fleetPhoto } from '@content/photos'
import { Gap, PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = { title: 'Despre noi', description: 'Daghemana transportă persoane din anul 2000 și administrează Autogara din Câmpia Turzii.' }

export default function Page() {
  return (
    <>
      <PageHead title="Despre noi" lead="Transport de persoane din anul 2000 și administrarea Autogării din Câmpia Turzii." />
      <div className="wrap section split">
        <div className="prose">
          <p>{NAME} are în administrare Autogara din Câmpia Turzii, {STREET}. Firma deservește comunele limitrofe ale orașului și poate efectua curse regulate, precum și curse ocazionale, atât în țară, cât și în străinătate.</p>
          <h2>Parcul auto de-a lungul anilor</h2>
          <dl className="years">
            <div><dt>2000</dt><dd>Firma își începe activitatea de transport de persoane, cu 5 autobuze.</dd></div>
            <div><dt>2007–2008</dt><dd>Parcul de autobuze este reînnoit.</dd></div>
            <div><dt>Capacități</dt><dd>Autocare de <span className="nowrap">{COACH_SEATS}</span> de persoane și microbuze de <span className="nowrap">{MINIBUS_SEATS}</span> de persoane. Întrebați la telefon ce vehicul este disponibil.</dd></div>
          </dl>
          <p>Parcul s-a mărit în timp, pe măsura creșterii veniturilor, prin investirea profitului în autovehicule.</p>
          <p><a href="/parc-auto">Fotografii din parcul auto</a></p>
          <Gap>Numărul de autocare și de microbuze de astăzi.</Gap>
        </div>
        <figure>
          <Picture photo={fleetPhoto} />
          <figcaption>Autocar Daghemana, fotografie din {fleetPhoto.year}</figcaption>
        </figure>
      </div>
    </>
  )
}
