import type { Metadata } from 'next'
import React from 'react'
import { Out, PageHead, Photo, Tel } from '@/components/Bits'
import { company, pages } from '@/site/company'
import { detailed, others } from '@/site/services'

export const metadata: Metadata = {
  title: 'Despre noi și servicii',
  description:
    'Serviciile AD Paneuro Pitești: mecanică și electrică auto, tinichigerie, vopsitorie, injecție, climatizare, roți, ITP și piese. Datele firmei.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p>
          PANEURO este un service auto multimarcă și face parte din rețeaua AD GARAGE. Se ocupă de întreținerea, reparația și
          controlul periodic al autoturismului.
        </p>
      </PageHead>

      <section className="wrap split block">
        <div>
          <h2>De ce alegi PANEURO?</h2>
          <p>Pentru că ai:</p>
          <ul className="dots">
            <li>Reparații și întreținere pentru toate mărcile de mașini</li>
            <li>Calitate la un preț corect</li>
            <li>Personal bine instruit și echipamente tehnice moderne</li>
            <li>Automobil la schimb</li>
            <li>Mai mult decât reparații și întreținere pentru mașina ta</li>
            <li>Garanție internațională pentru piese și manoperă</li>
          </ul>
          <p className="source">
            Lista este cea de pe <Out href={pages.about}>site-⁠ul firmei</Out>, unde nu are dată. Condițiile pentru automobilul
            la schimb și pentru garanție le aflați la telefon.
          </p>
        </div>
        <Photo name="vopsitorie" />
      </section>

      <section className="tint" id="servicii">
        <div className="wrap block">
          <h2>Servicii</h2>
          <div className="works">
            {detailed.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul className="dots">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3>Alte servicii</h3>
              <ul className="dots">
                {others.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="buttons">
            <Tel className="button" to={company.service}>
              Programare service:{' '}
            </Tel>
            <Tel className="button plain" to={company.itp}>
              Programare ITP:{' '}
            </Tel>
          </div>
        </div>
      </section>

      <section className="wrap block" id="date-firma">
        <h2>Date firmă</h2>
        <dl className="rows">
          <dt>Denumire</dt>
          <dd>{company.legal}</dd>
          <dt>Nr. O.R.C.</dt>
          <dd>J03/1409/2004</dd>
          <dt>C.I.F.</dt>
          <dd>RO16686330</dd>
          <dt>Sediul</dt>
          <dd>
            Pitești, str. Frații Golești <span className="nb">nr. 95</span>, jud. Argeș
          </dd>
          <dt>Punct de lucru</dt>
          <dd>
            Com. Căteasca, sat Recea <span className="nb">nr. 110 C</span>, jud. Argeș
          </dd>
        </dl>
      </section>
    </>
  )
}
