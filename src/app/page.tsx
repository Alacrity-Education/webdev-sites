import React from 'react'
import { Address, Hours, MapLink, Missing, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { others } from '@/site/services'

const services = ['Mecanică auto', 'Electrică auto', ...others]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Service auto pentru toate mărcile, ITP și piese</h1>
          <p>AD Paneuro face parte din rețeaua AD GARAGE. Ne găsiți la Pitești, pe autostrada A1, <span className="nb">km 107</span>, ieșirea Catanele.</p>
          <div className="buttons">
            <Tel className="button light" to={company.service}>
              Programare service:{' '}
            </Tel>
            <Tel className="button light" to={company.itp}>
              Programare ITP:{' '}
            </Tel>
          </div>
        </div>
        <Photo eager name="curte" />
      </section>

      <section aria-label="Pe scurt" className="wrap facts">
        <div>
          <h2>Cum vă programați</h2>
          <p>
            La telefon sau prin formularul online al firmei. După formular, un reprezentant al service-⁠ului vă contactează
            pentru confirmare.
          </p>
          <a className="more" href="/programare">
            Programare online
          </a>
        </div>
        <div>
          <h2>Adresa</h2>
          <Address />
          <MapLink />
        </div>
        <div>
          <h2>Program</h2>
          <Hours />
        </div>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Servicii</h2>
          <ul className="dots services">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <a className="button" href="/despre-noi#servicii">
            Lucrările, pe larg
          </a>
        </div>
      </section>

      <section className="wrap pair block">
        <div>
          <Photo name="vopsitorie" />
          <h2>Tinichigerie și vopsitorie</h2>
          <p>Hala de tinichigerie și vopsitorie este în aceeași curte cu recepția.</p>
          <Tel className="more" to={company.service}>
            Programări service:{' '}
          </Tel>
        </div>
        <div>
          <Photo name="itp" />
          <h2>Stație ITP</h2>
          <p>Inspecția tehnică periodică are număr separat pentru programări.</p>
          <Tel className="more" to={company.itp}>
            Programări ITP:{' '}
          </Tel>
          <Missing>tariful ITP și categoriile de vehicule acceptate.</Missing>
        </div>
      </section>

      <section className="tint">
        <div className="wrap two">
          <div>
            <h2>Piese auto</h2>
            <p>Piese pentru toate mărcile. Pentru preț și stoc, sunați sau cereți o ofertă.</p>
            <div className="buttons">
              <Tel className="button" to={company.parts}>
                Piese:{' '}
              </Tel>
              <a className="button plain" href="/cere-oferta">
                Cere ofertă
              </a>
            </div>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="lines">
              <li>
                E-⁠mail: <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href="/contact">Adrese, hartă și formular de contact</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
