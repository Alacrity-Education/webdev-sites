import type { Metadata } from 'next'

import { QUOTE_FIELDS, QUOTE_MAIL } from '@content/company'
import { Call, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Obține o cotație',
  description: 'Cereți o cotație gratuită pentru transport sau depozitare: ce date să trimiteți, pe e-mail sau la telefon 0757 063 406.',
}

export default function Quote() {
  return (
    <>
      <PageHead title="Obține o cotație gratuită" lead="Scrieți-ne sau sunați. Revenim cu un răspuns în termen de 24 de ore, de luni până vineri, între 09:00 și 17:00." />
      <div className="wrap section">
        <h2>Ce să ne trimiteți</h2>
        <div className="fields">
          {QUOTE_FIELDS.map((g) => (
            <div key={g.title}><h3>{g.title}</h3><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div>
        <p className="buttons"><a className="btn" href={QUOTE_MAIL}>Scrie e-mailul</a><Call /></p>
        <p className="note">Butonul deschide un e-mail în care lista de mai sus este deja scrisă; completați ce știți. Îl puteți trimite și direct la <Mail />.</p>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Preferați să vorbim?</h2>
          <p>Sunați la <Tel />, de luni până vineri, între 09:00 și 17:00. Vă ghidăm și dacă trimiteți marfă pentru prima dată.</p>
        </div>
      </section>
    </>
  )
}
