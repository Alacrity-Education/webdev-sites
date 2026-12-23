import type { Metadata } from 'next'

import { AskByMail, CallButton, Gap, PageHead, Source, Star } from '@/components/Bits'
import { official } from '@content/company'
import { offers, outings } from '@content/offer'

export const metadata: Metadata = {
  title: 'Oferta de servicii: excursii și transport de grup',
  description: 'Copil Trans pune la dispoziție microbuze și autobuz pentru excursii de adulți, excursii școlare și grupuri mici. Cereți o ofertă la telefon sau pe e-mail.',
}

export default function Oferta() {
  return (
    <>
      <PageHead title="Oferta de servicii" lead="Punem la dispoziție mașinile din parcul nostru auto pentru excursii sau orice alt transport de persoane." />
      <div className="wrap section">
        <div className="offers">
          {offers.map((o) => (
            <section key={o.id} id={o.id}>
              <h2>{o.title}</h2>
              <div>
                {o.vehicle && <p className="vehicle">{o.vehicle}</p>}
                {o.text && <p>{o.text}</p>}
              </div>
            </section>
          ))}
        </div>
        <p>Confirmați la telefon vehiculele disponibile și numărul de locuri.</p>
        <Source page={official.offer} />
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Unde mergeți cu noi</h2>
          <ul className="outings">{outings.map((o) => <li key={o}><Star />{o}</li>)}</ul>
        </div>
      </section>
      <section className="wrap section">
        <h2>Cereți o ofertă</h2>
        <p>Spuneți-ne data, locul de plecare, destinația și câte persoane sunteți.</p>
        <p className="buttons">
          <CallButton />
          <AskByMail subject="Cerere de ofertă pentru transport" lines={['Data', 'Locul de plecare', 'Destinația', 'Numărul de persoane', 'Telefon']}>Scrieți un e-mail</AskByMail>
        </p>
        <Gap>tarifele de închiriere, vehiculele disponibile în prezent, condițiile de rezervare și de anulare.</Gap>
      </section>
    </>
  )
}
