import React from 'react'
import { Address, HoursNote, ItpHours, MapLink, Prices, PricesNote, ServiceHours, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { services } from '@/site/services'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Service auto și ITP în Ploiești</h1>
            <p>Întreținere, reparații și inspecții tehnice periodice pentru orice marcă de mașină.</p>
            <div className="buttons">
              <Tel className="button" to={company.booking}>
                Programări:{' '}
              </Tel>
              <a className="button plain" href="/itp">
                Tarife ITP
              </a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Desen: o mașină văzută din profil, măsurată în șase puncte cu rigle roșii în forma literei „i” din siglă"
            fetchPriority="high"
            height={450}
            src="/masina.svg"
            width={880}
          />
        </div>
      </section>

      <section className="wrap block">
        <h2>Servicii</h2>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id}>
              <h3>
                <a href={`/servicii#${s.id}`}>{s.title}</a>
              </h3>
              <p>{s.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Inspecția tehnică periodică</h2>
            <p>
              Dacă mașina este respinsă la verificare, aveți 30 de zile să reveniți la aceeași stație, după reparații, pentru
              re‑verificarea sistemelor reparate, cu tarife reduse.
            </p>
            <a className="more" href="/itp">
              Toate tarifele și programul ITP
            </a>
          </div>
          <div>
            <Prices short />
            <PricesNote />
          </div>
        </div>
      </section>

      <section className="wrap facts">
        <div>
          <h2>Unde suntem</h2>
          <Address />
          <MapLink />
        </div>
        <div>
          <h2>Program</h2>
          <ServiceHours />
          <ItpHours />
          <HoursNote />
        </div>
        <div>
          <h2>Contact</h2>
          <ul className="lines">
            <li>
              <Tel to={company.booking}>Recepții și programări: </Tel>
            </li>
            <li>
              <Tel to={company.office}>Telefon/fax: </Tel>
            </li>
            <li>
              <Tel to={company.office2}>Telefon/fax: </Tel>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
          <a className="more" href="/contact">
            Toate datele de contact
          </a>
        </div>
      </section>
    </>
  )
}
