import type { Metadata } from 'next'

import { COACH_SEATS, MINIBUS_SEATS, official } from '@content/company'
import { coaches, minibuses } from '@content/photos'
import { AllPhones, CallButton, Gap, OfferMail, PageHead, Source } from '@/components/Bits'
import { Gallery } from '@/components/Gallery'

export const metadata: Metadata = { title: 'Parc auto: autocare și microbuze', description: 'Autocare de 53–56 de persoane și microbuze de 19–22 de persoane de la Daghemana, Câmpia Turzii, cu fotografii și cerere de ofertă.' }

export default function Page() {
  return (
    <>
      <PageHead title="Parc auto" lead={<>Microbuze de <span className="nowrap">{MINIBUS_SEATS}</span> de persoane și autocare de <span className="nowrap">{COACH_SEATS}</span> de persoane, pentru curse regulate și ocazionale. <a className="on-yellow" href="#oferta">Cereți o ofertă</a></>} />
      <section className="wrap section" id="microbuze">
        <h2>Microbuze</h2>
        <p><strong className="seats">{MINIBUS_SEATS}</strong> de persoane</p>
        <Gallery photos={minibuses} label="Fotografii cu microbuzele" />
      </section>
      <section className="wrap section-tail" id="autocare">
        <h2>Autocare</h2>
        <p><strong className="seats">{COACH_SEATS}</strong> de persoane</p>
        <Gallery photos={coaches} label="Fotografii cu autocarele" />
        <p className="more small">Anul de lângă fotografie este cel din datele imaginii sau ale fișierului publicat. Întrebați ce vehicul este disponibil acum.</p>
        <Source pages={[official.fleet]} />
      </section>
      <section className="band" id="oferta">
        <div className="wrap section prose">
          <h2>Cereți o ofertă</h2>
          <p>Sunați la <AllPhones /> sau trimiteți un e-mail cu data, traseul și numărul de persoane.</p>
          <p className="buttons"><CallButton /> <OfferMail /></p>
          <Gap>Tarifele de închiriere și dotările fiecărui vehicul nu sunt publicate pe site-ul oficial.</Gap>
        </div>
      </section>
    </>
  )
}
