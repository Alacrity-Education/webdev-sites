import React from 'react'
import { HolidayNote, Missing, Phones, Sign } from '@/components/Bits'
import { Status, Week } from '@/components/Hours'
import { email, stations } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Programări și contact',
  'Telefoanele, adresele și programul celor două stații ITP M&V Auto din Cluj-Napoca: str. Oașului 293 și str. A. V. Voievod 55.',
)

export default function Contact() {
  return (
    <div className="wrap page wide">
      <div className="text">
        <h1>Programări și contact</h1>
        <p className="lead">Pentru programări la inspecții tehnice, sunați la una dintre stații, în timpul programului de lucru.</p>
      </div>
      <div className="two stations">
        {stations.map((s) => (
          <section id={s.id} key={s.id}>
            <Sign station={s} />
            <p>{s.town}</p>
            <Phones station={s} />
            <Week hours={s.hours} name={`${s.street} ${s.number}`} withStatus />
            <Status hours={s.hours} />
            <a className="more" href={s.map}>
              Caută adresa pe Google Maps<span aria-hidden="true"> ↗</span>
              <span className="sr"> (pe alt site)</span>
            </a>
          </section>
        ))}
      </div>
      <HolidayNote />
      <div className="two">
        <div className="text">
          <h2>Firma</h2>
          <p>
            S.C. M&amp;V Auto S.R.L.
            <br />
            Str. Oașului <span className="nb">nr. 293</span>, <span className="nb">400645 Cluj-Napoca</span>
          </p>
          <p>
            E-{'⁠'}mail: <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p className="small">Programările nu se fac prin e-{'⁠'}mail, ci doar la telefon.</p>
        </div>
        <div className="text">
          <Missing>fotografii cu intrarea în fiecare stație și programul din zilele de sărbătoare.</Missing>
        </div>
      </div>
    </div>
  )
}
