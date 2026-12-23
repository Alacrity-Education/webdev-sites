import type { Metadata } from 'next'

import { Gap, Head, Offer, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Certificări',
  description: 'Certificatele TÜV Austria ale Apazol Trans pentru calitate și pentru sănătate și securitate în muncă, cu perioada lor de valabilitate.',
}

const certificates = [
  { name: 'EN ISO 9001:2008', about: 'Managementul calității', no: '20 100 102005776', first: '7 martie 2011', until: '6 martie 2017', scan: 'https://apazol.ro/images/tuv-9001-r.jpg' },
  { name: 'OHSAS 18001:2007', about: 'Sănătate și securitate în muncă', no: '20 116 102005777', first: '3 martie 2011', until: '2 martie 2017', scan: 'https://apazol.ro/images/tuv-18001-r.jpg' },
]

export default function Certificates() {
  return (
    <>
      <Head title="Certificări" lead={<>Certificatele de mai jos au fost valabile până în martie 2017. Pentru certificatele actuale, sunați la <Tel />.</>} />
      <section className="wrap section">
        <h2>Certificate TÜV Austria emise în 2014</h2>
        <div className="two certs">
          {certificates.map((c) => (
            <article key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.about}</p>
              <dl className="facts">
                <div><dt>Număr</dt><dd className="nowrap">{c.no}</dd></div>
                <div><dt>Prima certificare</dt><dd>{c.first}</dd></div>
                <div><dt>Emis</dt><dd>17 martie 2014</dd></div>
                <div><dt>Valabil până la</dt><dd>{c.until}</dd></div>
              </dl>
              <p className="more"><a href={c.scan}>Vedeți certificatul {c.name} (imagine)</a></p>
            </article>
          ))}
        </div>
        <p className="intro more">Ambele au acoperit transportul de mărfuri generale, închirierea de mijloace auto, utilaje și echipamente pentru construcții și intervențiile la rețele de apă și produse petroliere.</p>
        <Gap>certificatele valabile astăzi și licențele de transport.</Gap>
      </section>
      <section className="band section">
        <div className="wrap prose">
          <h2>Obiectivele noastre</h2>
          <ul className="dots">
            <li>Servicii de calitate, pe măsura așteptărilor clienților</li>
            <li>O reputație construită prin calitatea lucrărilor</li>
            <li>Respectarea cerințelor legale și a standardelor din domeniu</li>
            <li>Siguranța personalului propriu și a celorlalte persoane implicate</li>
            <li>Instruirea fiecărui angajat în privința sănătății și securității în muncă</li>
          </ul>
        </div>
      </section>
      <Offer />
    </>
  )
}
