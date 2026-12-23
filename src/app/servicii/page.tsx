import React from 'react'
import { Address, Missing, PageHead, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'
import { services } from '@/site/services'

export const metadata = pageMeta(
  'Servicii',
  'Diagnoză computerizată, revizii, frâne, direcție, climă, vulcanizare și inspecții tehnice periodice la AutoCSI, Cluj-Napoca.',
)

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p className="lead">AutoCSI este un service auto multimarcă.</p>
      </PageHead>
      <div className="wrap block groups">
        {services.map((g) => (
          <section className="split" key={g.group}>
            <h2>{g.group}</h2>
            <ul className="lines">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="split">
          <h2>Asistență online</h2>
          <div>
            <p>Ne descrieți problema la telefon sau prin e-⁠mail, împreună cu datele mașinii.</p>
            <p>
              <a className="more" href="/asistenta">
                Ce date ne trebuie
              </a>
            </p>
          </div>
        </section>
      </div>
      <section className="tint">
        <div className="wrap block split">
          <div>
            <h2>Veniți la garaj</h2>
            <p>
              Pentru a ne prezenta problema dumneavoastră, vă rugăm să veniți la garaj. Sunați înainte și întrebați când vă
              putem primi și cât costă lucrarea.
            </p>
            <p>Pentru inspecția tehnică periodică, întrebați la telefon ce vehicule se verifică și cum vă programați.</p>
          </div>
          <div>
            <p>
              <Tel className="number">
                <span className="sr">Sunați la </span>
              </Tel>
            </p>
            <Address />
            <Missing>prețurile, durata lucrărilor și condițiile de garanție.</Missing>
          </div>
        </div>
      </section>
    </>
  )
}
