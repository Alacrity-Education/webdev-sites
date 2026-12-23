import React from 'react'
import { Missing, PageHead, Tel } from '@/components/Bits'
import { services } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Servicii: caroserie, vopsitorie, tinichigerie | Cibatex',
  'Reparații ale caroseriei, vopsitorie auto și tinichigerie auto la Cibatex, Timișoara. Telefon: 0256 473 311.',
)

const drawings = ['/caroserie.svg', '/vopsitorie.svg', '/tinichigerie.svg']

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p>Principalele servicii pe care vi le oferim</p>
      </PageHead>

      <ul className="wrap cards">
        {services.map((s, i) => (
          <li key={s}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={240} src={drawings[i]} width={360} />
            <h2>{s}</h2>
          </li>
        ))}
      </ul>

      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Când ne sunați</h2>
            <p>
              Spuneți-ne marca și modelul mașinii și ce trebuie reparat. Întrebați când o puteți
              aduce la atelier.
            </p>
            <Tel className="button">Sunați: </Tel>
          </div>
          <div>
            <h2>Autorizare și calitate</h2>
            <p>
              Activitatea noastră a fost autorizată de R.A.R. cu autorizația{' '}
              <span className="nb">nr. 2919/2005</span>. Am implementat standardul de calitate{' '}
              <span className="nb">ISO 9001/2001</span>.
            </p>
            <p>Pentru documentele în vigoare, întrebați la telefon.</p>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <h2>Lucrări</h2>
        <Missing>fotografii cu mașini reparate și vopsite în atelier.</Missing>
      </section>
    </>
  )
}
