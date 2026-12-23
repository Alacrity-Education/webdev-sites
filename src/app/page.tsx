import React from 'react'
import { Address, Call, MapLink, Missing, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { works } from '@/site/menu'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo eager name="hale-deschise" sizes="(max-width: 700px) 210vw, 100vw" />
        <div className="wrap hero-text">
          <h1>Service auto și ITP în Constanța</h1>
          <div>
            <p>
              Reparăm și întreținem autoturisme și autovehicule de până la <span className="nb">3,5 tone</span> din gama VW,
              Audi, Seat și Skoda.
            </p>
            <Call />
          </div>
        </div>
      </section>

      <section className="wall">
        <div className="wrap">
          <h2>Ce lucrare aveți?</h2>
          <ul className="doors">
            {works.map((w) => (
              <li key={w.label}>
                <a href={w.href}>
                  <span className="door">
                    <strong>{w.label}</strong>
                    <span>{w.about}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Pe scurt" className="wrap facts">
        <div>
          <h2>Telefon</h2>
          <ul className="big">
            <li>
              <Tel to={company.office} />
            </li>
            <li>
              <Tel to={company.mobile} />
            </li>
          </ul>
        </div>
        <div>
          <h2>Adresa</h2>
          <Address />
          <MapLink />
        </div>
        <div>
          <h2>Program</h2>
          <Missing>programul atelierului și al stației ITP. Sunați înainte să veniți.</Missing>
        </div>
      </section>

      <section className="tint">
        <div className="wrap split">
          <Photo name="sala-asteptare" sizes="(min-width: 900px) 580px, 100vw" />
          <div>
            <h2>Urmăriți reparația din sala de așteptare</h2>
            <p>
              Posturile de lucru pentru electrică și mecanică sunt monitorizate video. Vă vedeți mașina pe toată durata
              reparației, din sala de așteptare.
            </p>
            <p>Aveți la dispoziție și o terasă în aer liber. Accesul la internet este liber.</p>
            <a className="more" href="/despre-noi">
              Despre noi
            </a>
          </div>
        </div>
      </section>

      <section className="wrap split block">
        <div>
          <h2>Turbosuflante</h2>
          <p>
            Montăm și recondiționăm turbosuflante. Lucrăm și în sistem cu turbosuflantă la schimb. Pentru modelul mașinii
            dumneavoastră, sunați.
          </p>
          <a className="more" href="/service#turbosuflante">
            Detalii despre turbosuflante
          </a>
        </div>
        <Photo name="mecanic-motor" sizes="(min-width: 900px) 580px, 100vw" />
      </section>
    </>
  )
}
