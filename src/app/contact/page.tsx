import type { Metadata } from 'next'

import { DEPARTMENTS, LEGAL, MAP, STREET, TOWN } from '@content/company'
import { Gap, Head, Offer, Phones, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Nordik Group, Str. Cireașov nr. 35, Slatina. Telefon 0744 607 212, fax 0249 435 590, e-mail office@nordikgroup.ro.',
}

const links = [
  ['Autoritatea Vamală Română', 'https://www.customs.ro/'],
  ['Intrastat, Institutul Național de Statistică', 'http://www.intrastat.ro/'],
  ['Ministerul Finanțelor', 'https://mfinante.gov.ro/'],
  ['Organizația Mondială a Vămilor', 'https://www.wcoomd.org/'],
  ['Registrul Auto Român', 'https://www.rarom.ro/'],
]

export default function Contact() {
  return (
    <>
      <Head title="Contact" lead="Pentru vamă, transport, Intrastat sau curierat, sunați-⁠ne ori scrieți-⁠ne." />

      <section className="section wrap split" aria-label="Date de contact">
        <div>
          <Phones />
          <h2>Telefoane pe departamente</h2>
          <dl className="facts">
            {DEPARTMENTS.map(([name, phones]) => (
              <div key={name}><dt>{name}</dt><dd>{phones.map((n) => <span className="line" key={n}><Tel n={n} /></span>)}</dd></div>
            ))}
          </dl>
          <p>Pentru vamă, sunați la numărul de sus.</p>
        </div>
        <div>
          <h2>Adresa</h2>
          <address>{LEGAL}<br />{STREET}<br />{TOWN}</address>
          <p><a href={MAP}>Căutați adresa pe Google Maps</a></p>
          <p>Sunați înainte să veniți.</p>
          <Gap>programul de lucru și codul poștal.</Gap>
        </div>
      </section>

      <div className="band"><Offer /></div>

      <section className="section wrap split" aria-labelledby="utile">
        <div>
          <h2 id="utile">Adrese utile</h2>
        </div>
        <ul className="lines">
          {links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
      </section>
    </>
  )
}
