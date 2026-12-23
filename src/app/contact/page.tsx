import type { Metadata } from 'next'

import { LANDLINE, PHONE, PHONE2, STATION, TYRES } from '@content/company'
import { Gap, Mail, nb, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Dispecerat Liber Trans Com Giurgiu: 0761 947 847 și 0762 268 796. Autogara: Str. Gloriei nr. 5. Vulcanizare: Str. Gloriei nr. 7.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap section two">
        <section>
          <h2>Dispecerat</h2>
          <p className="big"><Tel n={PHONE} /><br /><Tel n={PHONE2} /></p>
          <p>Tel./fax: <Tel n={LANDLINE} /><br />E-mail: <Mail /></p>
          </section>
        <section>
          <h2>Adrese în Giurgiu</h2>
          <dl className="facts">
            <div><dt>Autogara</dt><dd>{nb(STATION.street)}<br /><a href={STATION.map}>Căutați pe Google Maps</a></dd></div>
            <div><dt>Vulcanizare</dt><dd>{nb(TYRES.street)}<br /><a href={TYRES.map}>Căutați pe Google Maps</a></dd></div>
            <div><dt>Sediul firmei</dt><dd>{nb(TYRES.street)}</dd></div>
          </dl>
          <p className="small">Sediul apare și ca {nb('Str. Plevnei nr. 2')}. Pentru corespondență, întrebați la dispecerat.</p>
        </section>
      </div>
      <div className="wrap section-tail">
        <Gap>Programul de lucru al dispeceratului, al autogării și al vulcanizării.</Gap>
      </div>
    </>
  )
}
