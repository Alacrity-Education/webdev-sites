import type { Metadata } from 'next'
import React from 'react'
import { Address, Hours, PageHead, Photo, Route, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Tractări auto',
  description: 'Tractări și asistență tehnică pe traseu, non-stop: 0740 256 484. Adresa atelierului și cum ajungeți, în Gilău, județul Cluj.',
}

export default function Towing() {
  return (
    <>
      <PageHead title="Tractări auto">
        <p>Tractare și asistență tehnică pe traseu, <span className="nb">non-stop</span>. Sunați la:</p>
        <Tel className="button huge" to={company.towing} />
      </PageHead>
      <section className="tint" id="drum">
        <div className="wrap split">
          <div>
            <h2>Cum ajungeți la atelier</h2>
            <Address />
            <Route />
          </div>
          <div className="stack">
            <figure>
              <Photo name="atelier-langa-autostrada" sizes="(min-width: 900px) 560px, 100vw" />
              <figcaption>Hala atelierului, văzută de pe marginea drumului. Fotografie din 2012.</figcaption>
            </figure>
            <figure>
              <Photo name="indicator-a3" sizes="(min-width: 900px) 560px, 100vw" />
              <figcaption>Indicator spre autostrada A3, din galeria firmei, 2012. Locul exact nu este precizat.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="wrap block">
        <h2>Program</h2>
        <Hours />
      </section>
    </>
  )
}
