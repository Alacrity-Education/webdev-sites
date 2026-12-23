import type { Metadata } from 'next'
import React from 'react'
import { Call, Missing, PageHead, Photo } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description:
    'MSA Motors SRL, societate privată înființată în 2014 la Timișoara: montaj, verificare și service pentru tahografe, limitatoare de viteză și încălzitoare staționare.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p>
          MSA Motors SRL este o societate privată din Timișoara, înființată în 2014, specializată în echipamente pentru
          siguranța transporturilor rutiere.
        </p>
      </PageHead>
      <section className="wrap split block">
        <div>
          <h2>Cu ce ne ocupăm</h2>
          <p>
            Montăm, verificăm și reparăm tahografe, limitatoare de viteză și încălzitoare staționare. Pentru tahografe facem
            reparații în garanție și post-garanție.
          </p>
          <p>
            Lucrăm și cu sisteme de măsurare a consumului de combustibil, direct sau prin GPS, și cu sisteme de
            radiocomunicații rutiere. Vindem stații radio, microfoane, antene și accesorii.
          </p>
          <p>
            Lucrările se fac la punctul de lucru de pe Strada Chimiștilor <span className="nb">nr. 2</span>, în fosta autobază
            de pe Calea Buziașului, cu personal calificat.
          </p>
          <a className="more" href="/servicii">
            Toate serviciile
          </a>
        </div>
        <Photo alt="Camion alb cu semiremorcă pe șosea" height={252} name="camion" width={660} />
      </section>
      <section className="tint">
        <div className="wrap block">
          <h2>Date despre firmă</h2>
          <dl className="rows">
            <div>
              <dt>Denumire</dt>
              <dd>MSA MOTORS SRL</dd>
            </div>
            <div>
              <dt>Înființată</dt>
              <dd>2014</dd>
            </div>
            <div>
              <dt>Activitate</dt>
              <dd>Întreținerea și repararea autovehiculelor, cod CAEN 4520</dd>
            </div>
            <div>
              <dt>Punct de lucru</dt>
              <dd>Str. Chimiștilor nr. 2, Timișoara</dd>
            </div>
          </dl>
          <Missing>
            CUI, numărul din registrul comerțului, adresa sediului social, autorizațiile atelierului și fotografii din atelier.
          </Missing>
        </div>
      </section>
      <Call>Aveți o întrebare despre un tahograf?</Call>
    </>
  )
}
