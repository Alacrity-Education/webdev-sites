import type { Metadata } from 'next'

import { depts, DIRECTOR, LEGAL, MAP, STREET, TOWN } from '@content/company'
import { Gap, Head, Mail, Reach } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Telefoane și adrese de e-mail Labirint Com: transport, piese auto și service, vopsitorie, ITP, administrație. Strada Principală nr. 50, Frătăuții Vechi, județul Suceava.',
}

export default function Page() {
  return (
    <>
      <Head title="Contact" lead="Sunați direct la secția de care aveți nevoie.">
        <p className="buttons"><a className="btn btn-line" href={MAP}>Frătăuții Vechi pe Google Maps <span aria-hidden="true">↗</span></a></p>
      </Head>
      <div className="wrap section">
        <h2>Pe cine sunați</h2>
        <div className="reaches">
          <div className="reach">
            <p className="reach-name">Birou principal</p>
            <dl>
              <div><dt>{LEGAL}</dt><dd>{STREET}<br />{TOWN}</dd></div>
              <div><dt>E-mail</dt><dd><Mail /></dd></div>
            </dl>
          </div>
          <Reach dept={depts.transport} /><Reach dept={depts.service} /><Reach dept={depts.admin} /><Reach dept={depts.paint} /><Reach dept={depts.itp} />
        </div>
        <p className="note">Director transport: {DIRECTOR}. Pentru combustibil, construcții și închirieri de utilaje, sunați la administrație.</p>
        <Gap>programul de lucru al biroului, al service-ului și al stației ITP.</Gap>
      </div>
    </>
  )
}
