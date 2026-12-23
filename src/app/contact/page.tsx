import type { Metadata } from 'next'

import { COUNTY, departments, LEGAL, POSTCODE, TOWN } from '@content/company'
import { DepartmentFacts, Gap, Head } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Inter-Expres Câmpulung Muscel: transport 0740 144 436, magazin de piese auto 0248 512 377, piese auto en-gross 0248 512 568.',
}

export default function Contact() {
  return (
    <>
      <Head title="Contact" lead="Sunați direct la departamentul de care aveți nevoie." />
      <div className="wrap section">
        <div className="three">
          {departments.map((d) => (
            <section key={d.id} id={d.id} className="card">
              <h2>{d.name}</h2>
              <p>{d.what}</p>
              <DepartmentFacts d={d} />
              {!d.street && <p className="card-note">Pentru o ofertă, spuneți-ne ce marfă aveți, de unde pleacă, unde ajunge și când. <a href="/transport">Detalii despre transport</a></p>}
            </section>
          ))}
        </div>
        <p className="intro">În preajma sărbătorilor legale programul poate fi diferit. Întrebați la telefon.</p>
        <div className="company">
          <h2>Compania</h2>
          <p>{LEGAL}<br />{POSTCODE} {TOWN}, {COUNTY}, România</p>
          <Gap>adresa de e-mail, strada și numărul sediului social, codul fiscal, adresa și programul departamentului de transport.</Gap>
        </div>
      </div>
    </>
  )
}
