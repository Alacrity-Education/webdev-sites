import type { Metadata } from 'next'

import { CONTACT_FORM, FAX, LEGAL, MAP, STREET, TOWN } from '@content/company'
import { Gap, Head, Phones } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Opris Trans S.R.L., Str. Paris nr. 16, Satu Mare. Telefon 0361 427 888, mobil 0744 284 850, e-mail office@opristrans.ro.',
}

export default function Contact() {
  return (
    <>
      <Head title="Contact" />
      <div className="wrap section contact">
        <Phones />
        <div className="prose">
          <h2>Sediul</h2>
          <address>{LEGAL}<br />{STREET}<br />{TOWN}</address>
          <p><a href={MAP}>Caută adresa pe Google Maps</a></p>
          <p>Fax: <span className="nowrap">{FAX}</span></p>
          <p>Ne puteți trimite un mesaj și prin <a href={CONTACT_FORM}>formularul de contact de pe opristrans.ro</a>.</p>
          <p>Sunați înainte să veniți la sediu.</p>
          <Gap>programul de lucru, CUI și numărul din Registrul Comerțului.</Gap>
        </div>
      </div>
    </>
  )
}
