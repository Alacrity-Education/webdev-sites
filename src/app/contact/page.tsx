import type { Metadata } from 'next'

import { MAP, NAME, STREET, TOWN, official } from '@content/company'
import { Gap, Mail, OfferMail, PageHead, PhoneList, Source } from '@/components/Bits'

export const metadata: Metadata = { title: 'Contact', description: 'Telefoanele, adresa și e-mailul Daghemana: str. Laminoriștilor 90, Câmpia Turzii, jud. Cluj.' }

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Pentru orarul curselor și pentru închirieri, sunați sau scrieți." />
      <div className="wrap section split">
        <div className="prose">
          <h2>Telefon</h2>
          <PhoneList />
          <h2>E-mail</h2>
          <p><Mail /></p>
          <p><OfferMail /></p>
        </div>
        <div className="prose">
          <h2>Adresă</h2>
          <p><strong>{NAME}</strong><br />{STREET}<br />{TOWN}</p>
          <p><a href={MAP}>Caută adresa pe Google Maps<span aria-hidden="true"> ↗</span></a></p>
          <Gap>Programul de lucru și destinația fiecărui număr de telefon nu sunt publicate pe site-ul oficial.</Gap>
          <Source pages={[official.contact]} />
        </div>
      </div>
    </>
  )
}
