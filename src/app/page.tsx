import React from 'react'
import { PointCard, PriceList, PriceNote } from '@/components/Bits'
import { Axle } from '@/components/Drawings'
import { ServiceTable } from '@/components/ServiceTable'
import { points } from '@/site/company'
import { geometry } from '@/site/prices'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Geometrie roți, anvelope și jante în București</h1>
          <p>Auto Variant lucrează la două adrese. Sunați înainte să veniți.</p>
          <Axle className="for-wide" left={280} width={1184} />
          <Axle className="for-phone" left={90} width={560} />
        </div>
      </section>
      <section aria-label="Punctele de lucru" className="road">
        <div className="wrap two">
          {points.map((p) => (
            <div key={p.id}>
              <PointCard point={p}>
                <a className="more" href={`/contact#${p.id}`}>
                  Adresa pe hartă și e-{'⁠'}mail
                </a>
              </PointCard>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap block split">
        <div>
          <h2>Ce se lucrează la fiecare adresă</h2>
          <p>Lista este cea publicată de firmă pentru fiecare punct de lucru.</p>
          <p>
            Firma mai anunță montarea și demontarea roților, servicii de vulcanizare și{' '}
            <a href="/preturi#atelier">diagnoză auto multimarcă</a>, fără să spună la care adresă. Întrebați la telefon.
          </p>
        </div>
        <ServiceTable />
      </section>

      <section className="tint">
        <div className="wrap block split">
          <div>
            <h2>Prețuri la geometrie</h2>
            <p>
              Firma recomandă verificarea geometriei la cel mult <span className="nb">10.000 km</span> parcurși și la fiecare
              schimb de anvelope.
            </p>
            <PriceNote>Prețurile conțin TVA.</PriceNote>
            <p className="buttons">
              <a className="button" href="/preturi">
                Toate prețurile
              </a>
              <a className="button plain" href="/geometrie-roti">
                Ce se verifică
              </a>
            </p>
          </div>
          <PriceList caption="Prețuri la geometria roților" items={geometry} label="Mașina" />
        </div>
      </section>

      <section className="wrap block">
        <h2>Anvelope și jante</h2>
        <p>
          Firma, înființată în 2008, vinde anvelope și jante din tablă sau aliaj, din stoc sau la comandă, pentru turisme și
          autoutilitare.
        </p>
        <p>
          <a className="button plain" href="/anvelope-si-jante">
            Cum cereți o ofertă
          </a>
        </p>
      </section>
    </>
  )
}
