import type { Metadata } from 'next'

import { FACEBOOK, FAX, MAP, NAME, PHONE, PHONE_OFFICE, PHONE_TOURS, STREET, TOWN, official } from '@content/company'
import { Gap, Mail, PageHead, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Contact', description: 'Telefoanele Viltrans pentru excursii, curse regulate și închirieri. Strada Henri Coandă nr. 9, Râmnicu Vâlcea, jud. Vâlcea.' }

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Suntem la doar un apel distanță." />
      <div className="wrap section">
        <h2>Telefon</h2>
        <dl className="phones">
          <div><dt>Excursii: informații și rezervări</dt><dd><Tel n={PHONE_TOURS} /></dd></div>
          <div><dt>Curse regulate și închirieri de microbuze</dt><dd><Tel n={PHONE} /></dd></div>
          <div><dt>Informații generale</dt><dd><Tel n={PHONE_OFFICE} /></dd></div>
        </dl>
        <Gap>programul în care se răspunde la telefon și programul biroului.</Gap>
      </div>
      <section className="band">
        <div className="wrap section split">
          <div className="prose">
            <h2>Adresă</h2>
            <p><strong>{NAME}</strong><br />{STREET}<br />{TOWN}, România</p>
            <p><a href={MAP}>Caută adresa pe Google Maps<span aria-hidden="true"> ↗</span></a></p>
          </div>
          <div className="prose">
            <h2>E-mail, fax și Facebook</h2>
            <p>E-mail: <Mail /><br />Fax: <span className="nowrap">{FAX}</span><br />Facebook: <a href={FACEBOOK}>facebook.com/viltrans</a></p>
            <Source page={official.contact} />
          </div>
        </div>
      </section>
      <section className="wrap section">
        <h2>Carieră</h2>
        <p>Suntem mereu dispuși să ne mărim familia. Posturile anunțate pe site: șoferi profesioniști (categoria D) și ghizi turistici.</p>
        <p>Întreabă mai întâi la <Tel n={PHONE} /> ce posturi sunt libere acum, apoi trimite {'CV\u2060-\u2060ul'} și o scrisoare de intenție la <Mail />.</p>
      </section>
    </>
  )
}
