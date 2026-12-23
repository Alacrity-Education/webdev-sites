import React from 'react'
import { Address, Edge, MapLink, Tel } from '@/components/Bits'
import { company, services } from '@/site/company'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{company.slogan}</h1>
          <p>Reparații ale caroseriei, vopsitorie și tinichigerie auto în Timișoara.</p>
          <div className="buttons">
            <Tel className="button">Sunați: </Tel>
            <a className="button plain" href="/contact">
              Unde ne găsiți
            </a>
          </div>
        </div>
        <div className="hero-art">
          <Edge />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Desen: un pistol de vopsit acoperă cu albastru un element de caroserie grunduit"
            fetchPriority="high"
            height={560}
            src="/pistol.svg"
            width={500}
          />
        </div>
      </section>

      <section className="wrap about" id="despre-noi">
        <h2>Despre noi</h2>
        <div>
          <p className="lead">
            Suntem o societate comercială cu capital integral privat, înființată în{' '}
            <span className="nb">anul 1994</span>. Activitatea noastră principală este întreținerea
            și repararea autovehiculelor.
          </p>
          <p>
            Atuurile noastre sunt experiența în domeniul întreținerii și reparațiilor
            autovehiculelor, personalul specializat și echipamentele performante, specifice
            activității noastre.
          </p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap about">
          <h2>Servicii</h2>
          <div>
            <ul className="names">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="more" href="/servicii">
              Mai multe despre servicii
            </a>
          </div>
        </div>
      </section>

      <section className="wrap where">
        <h2>Unde ne găsiți</h2>
        <div>
          <Address />
          <MapLink className="more" />
        </div>
        <div>
          <Tel className="big" />
          <p>Sunați înainte să veniți, ca să aflați programul atelierului.</p>
        </div>
      </section>
    </>
  )
}
