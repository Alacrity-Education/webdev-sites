import type { Metadata } from 'next'

import { LANDLINE, page, PHONE, PHONE2, READ, STATION, TYRES } from '@content/company'
import { FILE_DATE } from '@content/timetable'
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
          <p className="small">Dispeceratul și e-⁠mailul: <a href={page('contact')}>pagina oficială de contact</a>, citită la {READ}. Tel./fax: antetul programelor, fișiere din {FILE_DATE}.</p>
        </section>
        <section>
          <h2>Adrese în Giurgiu</h2>
          <dl className="facts">
            <div><dt>Autogara</dt><dd>{nb(STATION.street)}<br /><a href={STATION.map}>Căutați pe Google Maps</a></dd></div>
            <div><dt>Vulcanizare</dt><dd>{nb(TYRES.street)}<br /><a href={TYRES.map}>Căutați pe Google Maps</a></dd></div>
            <div><dt>Sediul firmei</dt><dd>{nb(TYRES.street)}</dd></div>
          </dl>
          <p className="small">
            Sediul este cel din antetul programelor ({FILE_DATE}). <a href={page('home')}>Pagina oficială „Acasa”</a>, fără dată, indică
            alt sediu: {nb('Str. Plevnei nr. 2')}, cod poștal 080413. Pentru corespondență, întrebați înainte la dispecerat.
          </p>
        </section>
      </div>
      <div className="wrap section-tail">
        <Gap>Programul de lucru al dispeceratului, al autogării și al vulcanizării nu este publicat.</Gap>
      </div>
    </>
  )
}
